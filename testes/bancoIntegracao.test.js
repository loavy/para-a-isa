const fs = require('fs');
const path = require('path');
const { PGlite } = require('@electric-sql/pglite');

jest.mock('../BackEnd/src/Config/database', () => ({ query: jest.fn() }));
const pool = require('../BackEnd/src/Config/database');
const model = require('../BackEnd/src/Models/filtragemModel');
const usuarios = require('../BackEnd/src/Models/usuarioModel');
const { gerarHash, verificarSenha } = require('../BackEnd/src/services/senhas');
const { login } = require('../BackEnd/src/Controllers/authControllers');
process.env.JWT_SECRET = 'chave-integracao-usuarios-teste';

let banco;
beforeAll(async () => {
    banco = new PGlite();
    await banco.exec(fs.readFileSync(path.join(__dirname, '..', 'bd_LP.sql'), 'utf8'));
    pool.query.mockImplementation((sql, valores) => banco.query(sql, valores));
}, 60000);
afterAll(async () => { if (banco) await banco.close(); });

test('importa o SQL completo e preserva as 30 questões', async () => {
    const questoes = await model.buscarQuestoes();
    expect(questoes).toHaveLength(30);
    expect(questoes[0].alt_a).toBeTruthy();
    expect(questoes[0].alternativa_a).toBe(questoes[0].alt_a);
    expect(questoes[0].ano).toBe(2015);
});

test.each(['Gramática', 'Literatura'])('filtra %s sem misturar áreas', async area => {
    const questoes = await model.buscarQuestoes(undefined, undefined, undefined, area);
    expect(questoes.length).toBeGreaterThan(0);
    expect(questoes.every(q => q.nomea === area)).toBe(true);
    const filtros = await model.buscarFiltros(area);
    expect(filtros.temas).toEqual([...new Set(questoes.map(q => q.nomet))].sort((a, b) => a.localeCompare(b, 'pt-BR')));
});

test('combina filtros reais e preserva acentos e imagens', async () => {
    const questoes = await model.buscarQuestoes('Variação Linguística', 'ENEM', 'Alta', 'Gramática');
    expect(questoes.length).toBeGreaterThan(0);
    expect(questoes.every(q => q.nomet === 'Variação Linguística' && q.instituicao.includes('ENEM') && q.nomed === 'Alta')).toBe(true);
    const todas = await model.buscarQuestoes();
    expect(todas.filter(q => q.imagem)).toHaveLength(2);
});

test('trata o texto de um filtro como dado, sem executar SQL', async () => {
    await expect(model.buscarQuestoes("' OR 1=1 --")).resolves.toEqual([]);
    await expect(model.buscarQuestoes()).resolves.toHaveLength(30);
});

test('atualiza a view original sem apagar ou duplicar questões', async () => {
    const antes = await model.buscarQuestoes();
    await banco.exec(`
        DROP VIEW filtragem;
        CREATE VIEW filtragem AS
        SELECT idq, nomea, nomet, instituicao, nomed, enunciado,
               alt_a, alt_b, alt_c, alt_d, alt_e, resposta, comentario, material
        FROM area a
        INNER JOIN tema t ON a.ida = t.area
        INNER JOIN questao q ON t.idt = q.tema
        INNER JOIN vestibular v ON q.vestibular = v.idv
        INNER JOIN dificuldade d ON q.dificuldade = d.idd;
    `);
    const migracao = fs.readFileSync(path.join(__dirname, '..', 'BackEnd', 'sql', 'atualizar-filtragem.sql'), 'utf8');
    await banco.exec(migracao);
    await banco.exec(migracao);
    expect(await model.buscarQuestoes()).toEqual(antes);
});

test('o SQL versionado cria a estrutura sem incluir credenciais de acesso', async () => {
    expect((await banco.query('SELECT COUNT(*)::integer AS total FROM usuario')).rows[0].total).toBe(0);
});

test('cria um usuário, armazena o hash e autentica com os dados do SQL', async () => {
    const senha = 'senha-teste-integracao';
    const usuario = await usuarios.criarUsuario('Aluna de teste', 'aluna@example.com', await gerarHash(senha));
    expect(usuario.email).toBe('aluna@example.com');
    expect(usuario.senha_hash).toBeUndefined();
    const salvo = await usuarios.buscarPorEmail(usuario.email);
    expect(salvo.senha_hash).not.toBe(senha);
    expect(salvo.senha_hash).toMatch(/^\$2b\$12\$/);
    expect(await verificarSenha(senha, salvo.senha_hash)).toBe(true);
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    await login({ body: { email: ' ALUNA@EXAMPLE.COM ', password: senha } }, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json.mock.calls[0][0].token).toEqual(expect.any(String));
    await expect(usuarios.criarUsuario('Duplicada', usuario.email, salvo.senha_hash)).rejects.toMatchObject({ code: '23505' });
    await expect(usuarios.buscarPorEmail("' OR 1=1 --")).resolves.toBeNull();
});

test('a migração de usuários pode ser repetida e preserva as contas e as questões', async () => {
    const migracao = fs.readFileSync(path.join(__dirname, '..', 'BackEnd', 'sql', 'criar-usuarios.sql'), 'utf8');
    await banco.exec(migracao);
    await banco.exec(migracao);
    expect(await usuarios.buscarPorEmail('aluna@example.com')).toBeTruthy();
    expect(await model.buscarQuestoes()).toHaveLength(30);
});

test('a tabela de senhas não permite ler registros com uma role pública', async () => {
    await banco.exec('CREATE ROLE visitante_teste; GRANT SELECT ON usuario TO visitante_teste; SET ROLE visitante_teste;');
    try {
        expect((await banco.query('SELECT * FROM usuario')).rows).toEqual([]);
    } finally { await banco.exec('RESET ROLE;'); }
});
