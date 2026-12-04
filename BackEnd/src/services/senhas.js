const bcrypt = require('bcryptjs');

function validarEmail(email) {
    return typeof email === 'string' && email.trim().length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validarSenha(senha) {
    if (typeof senha !== 'string' || senha.length < 12) {
        throw new Error('A senha deve ter pelo menos 12 caracteres.');
    }
    if (Buffer.byteLength(senha, 'utf8') > 72) {
        throw new Error('A senha deve ter no máximo 72 bytes em UTF-8.');
    }
}

async function gerarHash(senha) {
    validarSenha(senha);
    return bcrypt.hash(senha, 12);
}

async function verificarSenha(senha, hash) {
    if (typeof senha !== 'string' || Buffer.byteLength(senha, 'utf8') > 72) return false;
    return bcrypt.compare(senha, hash);
}

module.exports = { validarEmail, validarSenha, gerarHash, verificarSenha };
