const pool = require("../Config/database");

// Monta uma busca no banco de acordo com os filtros escolhidos.
async function buscarQuestoes(nomet, instituicao, nomed) {
    // Esta é a consulta básica, que busca todas as questões.
    let sql = `
        SELECT * FROM filtragem
        WHERE 1=1
    `;

    let valores = [];
    let contador = 1;

    // Acrescenta o filtro de tema, quando ele foi informado.
    if (nomet) {
        sql += ` AND nomet ILIKE $${contador}`;
        valores.push(`%${nomet}%`);
        contador++;
    }

    // Acrescenta o filtro de instituição, quando ele foi informado.
    if (instituicao) {
        sql += ` AND instituicao ILIKE $${contador}`;
        valores.push(`%${instituicao}%`);
        contador++;
    }

    // Acrescenta o filtro de dificuldade, quando ele foi informado.
    if (nomed) {
        sql += ` AND nomed ILIKE $${contador}`;
        valores.push(`%${nomed}%`);
        contador++;
    }

    // Executa a consulta preparada no PostgreSQL.
    console.log(sql);
    console.log(valores);

    const result = await pool.query(sql, valores);

    return result.rows;
}

module.exports = {
    buscarQuestoes
};