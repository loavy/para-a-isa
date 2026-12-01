const pool = require("../Config/database");

// Monta uma busca no banco de acordo com os filtros escolhidos.
async function buscarQuestoes(nomet, instituicao, nomed) {
    let sql = `
        SELECT * FROM filtragem
        WHERE 1=1
    `;

    let valores = [];
    let contador = 1;

    if (nomet) {
        sql += ` AND nomet ILIKE $${contador}`;
        valores.push(`%${nomet}%`);
        contador++;
    }

    if (instituicao) {
        sql += ` AND instituicao ILIKE $${contador}`;
        valores.push(`%${instituicao}%`);
        contador++;
    }

    if (nomed) {
        sql += ` AND nomed ILIKE $${contador}`;
        valores.push(`%${nomed}%`);
        contador++;
    }

    // Executa a consulta principal
    const result = await pool.query(sql, valores);

    // Diagnóstico do banco utilizado em produção
    const diagnostico = await pool.query(`
        SELECT
            current_database() AS banco,
            current_schema() AS esquema,
            current_setting('search_path') AS caminho,
            (SELECT COUNT(*) FROM filtragem) AS total_no_banco
    `);

    console.log("DIAGNÓSTICO DO BANCO:", diagnostico.rows[0]);
    console.log("QUESTÕES RETORNADAS:", result.rows.length);

    return result.rows;
}

module.exports = {
    buscarQuestoes
};