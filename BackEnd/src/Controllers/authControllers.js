const jwt = require('jsonwebtoken');
const usuarios = require('../Models/usuarioModel');
const { validarEmail, verificarSenha } = require('../services/senhas');

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!validarEmail(email) || typeof password !== 'string' || !password) {
    return res.status(400).json({ mensagem: 'E-mail válido e senha são obrigatórios' });
  }
  if (!process.env.JWT_SECRET) {
    return res.status(503).json({ mensagem: 'Autenticação não configurada no servidor' });
  }
  try {
    const usuario = await usuarios.buscarPorEmail(email.trim().toLowerCase());
    if (!usuario || !usuario.ativo || !await verificarSenha(password, usuario.senha_hash)) {
      return res.status(401).json({ mensagem: 'Credenciais inválidas' });
    }
    const token = jwt.sign(
      { email: usuario.email, nome: usuario.nome }, process.env.JWT_SECRET,
      { subject: String(usuario.id_usuario), expiresIn: '2h', algorithm: 'HS256' }
    );
    return res.status(200).json({ token });
  } catch (erro) {
    console.error('Erro ao autenticar usuário:', erro.code || 'Falha interna');
    return res.status(500).json({ mensagem: 'Não foi possível entrar. Tente novamente.' });
  }
}
module.exports = { login };
