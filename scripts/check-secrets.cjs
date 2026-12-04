// Verifica o conteúdo do índice Git sem mostrar valores sensíveis.
const { execFileSync } = require('node:child_process');

function git(args, options = {}) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 30 * 1024 * 1024, ...options });
}
const root = git(['rev-parse', '--show-toplevel']).trim();
process.chdir(root);
const files = git(['ls-files', '-z']).split('\0').filter(Boolean);
const issues = [];
const privatePath = /(?:^|\/)(?:\.env[^/]*|\.envrc|\.private|secrets|credentials|\.git-credentials|\.netrc|\.npmrc|id_rsa|id_ed25519)(?:\/|$)|\.(?:pem|key|p8|p12|pfx|jks|keystore|mobileprovision|dump|backup)$|\.(?:local|private)\.sql$|(?:service-account|credentials)[^/]*\.json$/i;
const rules = [
  ['chave privada', /-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/],
  ['token GitHub', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ['chave Supabase', /\bsb_secret_[A-Za-z0-9_-]{15,}\b/],
  ['chave AWS', /\bAKIA[0-9A-Z]{16}\b/],
  ['hash de senha incluído no código ou SQL', /\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}/],
];

for (const file of files) {
  const example = /(?:^|\/)\.env\.example$/.test(file);
  if (privatePath.test(file) && !example) { issues.push([file, 'arquivo privado incluído no Git']); continue; }
  if (/\.(?:png|jpe?g|gif|ico|woff2?|ttf|lock)$|package-lock\.json$/.test(file)) continue;
  const content = git(['show', `:${file}`]);
  for (const [label, pattern] of rules) if (pattern.test(content)) issues.push([file, label]);
  // Credenciais fictícias dos testes não são credenciais de produção.
  if (!/^(?:testes|tests)\//.test(file)) {
    const assignments = content.matchAll(/(?:DB_PASSWORD|AUTH_PASSWORD|JWT_SECRET|DATABASE_URL)\s*[=:]\s*['"]([^'"\r\n]+)['"]/g);
    for (const match of assignments) {
      if (!/^(?:substitua|preencha|defina|example|exemplo|YOUR_|SUA_|\[|<)/i.test(match[1])) issues.push([file, 'credencial literal']);
    }
    for (const match of content.matchAll(/postgres(?:ql)?:\/\/[^\s:'"<>]+:([^\s@'"<>]+)@/gi)) {
      if (!/^(?:\[|YOUR_|SUA_|SENHA|PASSWORD)/i.test(match[1])) issues.push([file, 'URI de banco com senha']);
    }
  }
  for (const match of content.matchAll(/\b(eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\b/g)) {
    try {
      const claims = JSON.parse(Buffer.from(match[1].split('.')[1], 'base64url').toString('utf8'));
      if (claims.role === 'service_role') issues.push([file, 'token Supabase service_role']);
    } catch { /* Texto que não é um JWT. */ }
  }
  if (example) {
    for (const line of content.split(/\r?\n/)) {
      const match = line.match(/^(?:DATABASE_URL|DB_PASSWORD|JWT_SECRET|AUTH_PASSWORD)=(.*)$/);
      if (match && match[1] && !/^(?:substitua|preencha|defina|example|exemplo)/i.test(match[1])) issues.push([file, 'valor real em modelo de ambiente']);
    }
  }
}
if (issues.length) {
  console.error('Envio bloqueado: revise os arquivos abaixo. Valores privados não são exibidos.');
  for (const [file, reason] of issues) console.error(`- ${file}: ${reason}`);
  process.exitCode = 1;
} else console.log(`Revisão de segredos: ${files.length} arquivos do índice verificados, sem padrões bloqueados.`);
