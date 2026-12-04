const { emitKeypressEvents } = require('node:readline');
const { validarEmail, gerarHash } = require('../src/services/senhas');

function lerSenha(pergunta) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    return Promise.reject(new Error('Execute este comando em um terminal interativo para definir a senha.'));
  }
  return new Promise((resolve, reject) => {
    let senha = '';
    emitKeypressEvents(process.stdin);
    process.stdout.write(pergunta);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    function concluir(erro) {
      process.stdin.removeListener('keypress', digitar);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write('\n');
      if (erro) reject(erro); else resolve(senha);
    }
    function digitar(texto, tecla = {}) {
      if (tecla.ctrl && tecla.name === 'c') return concluir(new Error('Operação cancelada.'));
      if (tecla.name === 'return' || tecla.name === 'enter') return concluir();
      if (tecla.name === 'backspace') {
        if (senha) { senha = [...senha].slice(0, -1).join(''); process.stdout.write('\b \b'); }
      } else if (texto && !tecla.ctrl && !tecla.meta && !/[\u0000-\u001f\u007f]/.test(texto)) {
        senha += texto;
        process.stdout.write('*');
      }
    }
    process.stdin.on('keypress', digitar);
  });
}

async function main() {
  const somenteSql = process.argv.includes('--sql');
  const [emailInformado, ...partesNome] = process.argv.slice(2).filter(arg => arg !== '--sql');
  const nome = partesNome.join(' ').trim();
  if (!validarEmail(emailInformado) || !nome || nome.length > 100) {
    throw new Error('Uso: npm run usuario:criar -- seu@email.com "Seu Nome" (ou usuario:sql para gerar um INSERT).');
  }
  const email = emailInformado.trim().toLowerCase();
  const senha = await lerSenha('Senha (pelo menos 12 caracteres): ');
  const confirmacao = await lerSenha('Confirme a senha: ');
  if (senha !== confirmacao) throw new Error('As senhas não coincidem.');
  const hash = await gerarHash(senha);
  if (somenteSql) {
    const literal = valor => "'" + valor.replace(/'/g, "''") + "'";
    process.stdout.write('\n-- Execute no SQL Editor após criar a tabela usuario:\n');
    process.stdout.write(`INSERT INTO usuario (nome, email, senha_hash) VALUES (${literal(nome)}, ${literal(email)}, ${literal(hash)});\n`);
    return;
  }
  const pool = require('../src/Config/database');
  try {
    const { criarUsuario } = require('../src/Models/usuarioModel');
    const usuario = await criarUsuario(nome, email, hash);
    process.stdout.write(`Conta criada: ${usuario.email}\n`);
  } finally { await pool.end(); }
}

main().catch(erro => {
  console.error(erro.code === '23505' ? 'Já existe uma conta com esse e-mail.' : erro.message);
  process.exitCode = 1;
});
