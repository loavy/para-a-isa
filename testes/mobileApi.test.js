const http = require('http');
process.env.JWT_SECRET = 'chave-teste-mobile';
jest.mock('../BackEnd/src/Models/usuarioModel', () => ({ buscarPorEmail: jest.fn() }));
const usuarios = require('../BackEnd/src/Models/usuarioModel');
const bcrypt = require('bcryptjs');
jest.mock('../BackEnd/src/Models/filtragemModel', () => ({
    buscarQuestoes: jest.fn().mockResolvedValue([]),
    buscarFiltros: jest.fn().mockResolvedValue({ temas: ['Romantismo'], bancas: ['ENEM'], dificuldades: ['Alta'] })
}));
const model = require('../BackEnd/src/Models/filtragemModel');
const app = require('../BackEnd/app');
let server;
beforeAll(async () => {
    usuarios.buscarPorEmail.mockResolvedValue({
        id_usuario: 1, nome: 'Teste', email: 'teste@example.com', ativo: true,
        senha_hash: await bcrypt.hash('senha-teste', 4)
    });
    await new Promise(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
});
afterAll(async () => { await new Promise(resolve => server.close(resolve)); });

function request(url, options = {}) {
    return new Promise((resolve, reject) => {
        const req = http.request({ hostname: '127.0.0.1', port: server.address().port, path: url, ...options }, res => {
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => resolve({
                status: res.statusCode,
                body: res.headers['content-type']?.includes('application/json') ? JSON.parse(body) : body
            }));
        });
        req.on('error', reject);
        req.end(options.body);
    });
}

test('login fornece token que valida a sessão; sem token o acesso é recusado', async () => {
    const login = await request('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'teste@example.com', password: 'senha-teste' })
    });
    expect(login.status).toBe(200);
    expect((await request('/api/auth/sessao')).status).toBe(401);
    const sessao = await request('/api/auth/sessao', { headers: { Authorization: `Bearer ${login.body.token}` } });
    expect(sessao).toEqual({ status: 200, body: { email: 'teste@example.com' } });
});

test('questões e opções de filtros aceitam área via URL', async () => {
    const query = '?nomea=' + encodeURIComponent('Gramática');
    expect((await request('/api/questoes' + query)).status).toBe(200);
    expect(model.buscarQuestoes).toHaveBeenCalledWith(undefined, undefined, undefined, 'Gramática');
    const filtros = await request('/api/questoes/filtros' + query);
    expect(filtros.status).toBe(200);
    expect(filtros.body.temas).toEqual(['Romantismo']);
    expect(model.buscarFiltros).toHaveBeenCalledWith('Gramática');
});

test('recusa filtros duplicados', async () => {
    expect((await request('/api/questoes?nomea=a&nomea=b')).status).toBe(400);
    expect((await request('/api/questoes/filtros?nomea=a&nomea=b')).status).toBe(400);
});

test('serve as duas imagens referenciadas no banco', async () => {
    expect((await request('/assets/img6.png')).status).toBe(200);
    expect((await request('/assets/img10.png')).status).toBe(200);
});
