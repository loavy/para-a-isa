const pool = require("../Config/database");

// Monta uma busca no banco de acordo com os filtros escolhidos.
async function buscarQuestoes(nomet, instituicao, nomed, nomea) {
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

    if (nomea) {
        sql += ` AND nomea = $${contador}`;
        valores.push(nomea);
    }

    sql += ' ORDER BY idq';
    const result = await pool.query(sql, valores);

    return result.rows;
}

async function buscarFiltros(nomea) {
    const resultado = await pool.query(`
        SELECT DISTINCT nomet, instituicao, nomed FROM filtragem
        WHERE ($1::text IS NULL OR nomea = $1)
    `, [nomea || null]);
    const listar = campo => [...new Set(resultado.rows.map(row => row[campo]).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return { temas: listar('nomet'), bancas: listar('instituicao'), dificuldades: listar('nomed') };
}

module.exports = { buscarQuestoes, buscarFiltros };
