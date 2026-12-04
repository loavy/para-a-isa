const pool = require('../Config/database');

async function buscarPorEmail(email) {
    const result = await pool.query(`
        SELECT id_usuario, nome, email, senha_hash, ativo
        FROM usuario WHERE email = $1 LIMIT 1
    `, [email]);
    return result.rows[0] || null;
}

async function criarUsuario(nome, email, senhaHash) {
    const result = await pool.query(`
        INSERT INTO usuario (nome, email, senha_hash) VALUES ($1, $2, $3)
        RETURNING id_usuario, nome, email
    `, [nome, email, senhaHash]);
    return result.rows[0];
}

module.exports = { buscarPorEmail, criarUsuario };
