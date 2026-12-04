require('dotenv').config({ quiet: true });

async function main() {
    if (!process.env.DATABASE_URL && !process.env.DB_HOST) {
        throw Object.assign(new Error(), { code: 'CONFIGURACAO_AUSENTE' });
    }
    const pool = require('../src/Config/database');
    try {
        const estrutura = await pool.query("SELECT to_regclass('public.usuario') AS usuarios, to_regclass('public.filtragem') AS questoes");
        if (!estrutura.rows[0].usuarios || !estrutura.rows[0].questoes) {
            throw Object.assign(new Error(), { code: 'ESTRUTURA_SQL_INCOMPLETA' });
        }
        const resultado = await pool.query('SELECT COUNT(*)::integer AS total FROM filtragem');
        console.log(JSON.stringify({ conexao: 'ok', usuarios: 'tabela encontrada', questoes: resultado.rows[0].total }));
    } finally { await pool.end(); }
}

main().catch(erro => {
    const code = /^[A-Z0-9_]+$/.test(erro.code || '') ? erro.code : 'CONEXAO_FALHOU';
    console.error(`Verificação do banco falhou (${code}). Confira a configuração local ou da Vercel; nenhuma credencial foi exibida.`);
    process.exitCode = 1;
});
