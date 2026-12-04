// Define credenciais fictícias para os testes
process.env.JWT_SECRET = 'chave_teste_123';
jest.mock('../BackEnd/src/Models/usuarioModel', () => ({ buscarPorEmail: jest.fn() }));
const usuarios = require('../BackEnd/src/Models/usuarioModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
let senhaHash;
beforeAll(async () => { senhaHash = await bcrypt.hash('senha123', 4); });
beforeEach(() => {
    jest.clearAllMocks();
    usuarios.buscarPorEmail.mockImplementation(async email => email === 'teste@email.com'
        ? { id_usuario: 1, nome: 'Teste', email, senha_hash: senhaHash, ativo: true } : null);
});

// Importa a função de login
const { login } = require('../BackEnd/src/Controllers/authControllers');

// Cria uma resposta simulada
function criarResposta() {
    return {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };
}

// Teste 1: campos vazios
test('Deve retornar erro quando os campos estiverem vazios', async () => {
    const req = {
        body: {
            email: '',
            password: ''
        }
    };

    const res = criarResposta();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
        mensagem: 'E-mail válido e senha são obrigatórios'
    });
});

// Teste 2: credenciais incorretas
test('Deve retornar erro com credenciais inválidas', async () => {
    const req = {
        body: {
            email: 'errado@email.com',
            password: 'senhaerrada'
        }
    };

    const res = criarResposta();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
        mensagem: 'Credenciais inválidas'
    });
});

// Teste 3: credenciais corretas
test('Deve permitir login com credenciais corretas', async () => {
    const req = {
        body: {
            email: 'teste@email.com',
            password: 'senha123'
        }
    };

    const res = criarResposta();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
            token: expect.any(String)
        })
    );
    const payload = jwt.verify(res.json.mock.calls[0][0].token, process.env.JWT_SECRET);
    expect(payload.sub).toBe('1');
    expect(payload.email).toBe('teste@email.com');
});

test('normaliza e-mail e recusa senha incorreta ou conta desativada', async () => {
    const res = criarResposta();
    await login({ body: { email: '  TESTE@EMAIL.COM ', password: 'senha123' } }, res);
    expect(res.status).toHaveBeenCalledWith(200);
    const erro = criarResposta();
    await login({ body: { email: 'teste@email.com', password: 'outra-senha' } }, erro);
    expect(erro.status).toHaveBeenCalledWith(401);
    usuarios.buscarPorEmail.mockResolvedValue({ ativo: false, senha_hash: senhaHash });
    const inativo = criarResposta();
    await login({ body: { email: 'teste@email.com', password: 'senha123' } }, inativo);
    expect(inativo.status).toHaveBeenCalledWith(401);
});

test.each([{}, { email: [], password: {} }, { email: 'inválido', password: 'senha' }])('valida o corpo do login: %j', async body => {
    const res = criarResposta();
    await login({ body }, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(usuarios.buscarPorEmail).not.toHaveBeenCalled();
});

test('recusa o login sem JWT_SECRET em vez de usar uma chave pública padrão', async () => {
    const secret = process.env.JWT_SECRET;
    delete process.env.JWT_SECRET;
    try {
        const res = criarResposta();
        await login({ body: { email: 'teste@email.com', password: 'senha123' } }, res);
        expect(res.status).toHaveBeenCalledWith(503);
    } finally { process.env.JWT_SECRET = secret; }
});

test('não expõe detalhes do banco em uma falha de autenticação', async () => {
    usuarios.buscarPorEmail.mockRejectedValue(new Error('detalhes privados da conexão'));
    const log = jest.spyOn(console, 'error').mockImplementation(() => {});
    try {
        const res = criarResposta();
        await login({ body: { email: 'teste@email.com', password: 'senha123' } }, res);
        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ mensagem: 'Não foi possível entrar. Tente novamente.' });
    } finally { log.mockRestore(); }
});
