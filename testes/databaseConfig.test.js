const { Client } = require('pg');
const original = { ...process.env };
let pool;

afterEach(async () => {
    if (pool) await pool.end();
    pool = undefined;
    process.env = { ...original };
    jest.resetModules();
});

test('Transaction pooler: URI tem prioridade e usa uma conexão por instância', () => {
    process.env.DATABASE_URL = 'postgresql://postgres.projeto:senha-ficticia@pooler.example.com:6543/postgres';
    process.env.DB_HOST = 'host-ignorado.example.com';
    process.env.DB_SSL = 'true';
    pool = require('../BackEnd/src/Config/database');
    const conexao = new Client(pool.options).connectionParameters;
    expect(conexao.host).toBe('pooler.example.com');
    expect(conexao.port).toBe(6543);
    expect(conexao.user).toBe('postgres.projeto');
    expect(conexao.database).toBe('postgres');
    expect(conexao.ssl).toEqual({ rejectUnauthorized: false });
    expect(pool.options.max).toBe(1);
    expect(pool.options.allowExitOnIdle).toBe(true);
});

test('PostgreSQL local: campos separados e SSL desativado continuam disponíveis', () => {
    delete process.env.DATABASE_URL;
    process.env.DB_HOST = 'localhost';
    process.env.DB_USER = 'postgres';
    process.env.DB_NAME = 'bd_lp';
    process.env.DB_PASSWORD = 'senha-ficticia';
    process.env.DB_PORT = '5432';
    process.env.DB_SSL = 'false';
    pool = require('../BackEnd/src/Config/database');
    const conexao = new Client(pool.options).connectionParameters;
    expect(conexao.host).toBe('localhost');
    expect(conexao.port).toBe(5432);
    expect(conexao.ssl).toBe(false);
});
