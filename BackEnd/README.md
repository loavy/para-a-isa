# API pública e usuários no PostgreSQL

Execute o SQL em um PostgreSQL hospedado, como o Supabase. A API Express na Vercel conecta a esse banco com credenciais guardadas nas variáveis de ambiente do servidor. O aplicativo usa a URL HTTPS da API.

## Instalar o SQL

- **Banco vazio:** execute [`bd_LP.sql`](../bd_LP.sql) no SQL Editor do Supabase. Ele cria seis tabelas, incluindo `usuario`, a view `filtragem` e as 30 questões.
- **Banco que já tem as questões:** execute [`sql/criar-usuarios.sql`](sql/criar-usuarios.sql) e [`sql/atualizar-filtragem.sql`](sql/atualizar-filtragem.sql). Eles preservam os registros existentes.

A tabela `usuario` tem `id_usuario`, `nome`, `email`, `senha_hash`, `ativo` e `criado_em`. O e-mail é único e fica em letras minúsculas. As senhas são armazenadas com bcrypt e comparadas pela API. A tabela tem RLS habilitada, sem políticas de leitura pública. A conexão PostgreSQL da API usa a role proprietária do banco, conforme a URI do Supabase.

## Contas no banco

As contas que você já criou no Supabase são preservadas. Os scripts versionados contêm a estrutura da tabela, sem e-mails de acesso nem hashes de senhas. A carga inicial que existia no projeto foi preservada localmente em `.private/usuario-inicial.sql`, ignorada pelo Git; ela não é necessária para publicar a API se a conta já está no banco.

Na pasta `BackEnd`, instale as dependências e gere um INSERT:

```powershell
npm.cmd ci
npm.cmd run usuario:sql -- seu@email.com "Seu Nome"
```

O terminal pede a senha duas vezes, exibindo asteriscos. Use pelo menos 12 caracteres, com no máximo 72 bytes em UTF-8. O comando mostra um `INSERT INTO usuario` contendo o hash. Cole esse INSERT no SQL Editor depois de instalar a tabela. Essa opção funciona sem configurar a conexão local com o banco.

Para cadastrar diretamente no banco pelo computador, configure `.env` e use:

```powershell
npm.cmd run usuario:criar -- seu@email.com "Seu Nome"
```

Os comandos criam novas contas. Um e-mail já cadastrado não é sobrescrito. Repita para adicionar outras pessoas. A criação de contas é feita pelos comandos; o aplicativo mantém a tela de login. Guarde INSERTs com dados de acesso apenas na pasta local `.private/`, sem enviá-los ao repositório.

`AUTH_USER` e `AUTH_PASSWORD` não são mais utilizados. Para desativar uma conta, defina `ativo = false` no banco; isso bloqueia novos logins. Tokens já emitidos duram até duas horas.

## Publicar a API na Vercel

1. Envie o repositório para seu GitHub e importe-o na Vercel.
2. Defina **Root Directory: `BackEnd`**. O `vercel.json` seleciona Express, e `app.js` exporta a aplicação.
3. Configure as variáveis abaixo em **Settings → Environment Variables**.
4. Faça o deploy e anote a URL de produção da API.

| Variável | Valor |
| --- | --- |
| `DATABASE_URL` | URI de **Connect → Transaction pooler** no Supabase, com a senha real do banco |
| `DB_SSL` | `true` |
| `JWT_SECRET` | Chave aleatória longa e exclusiva do servidor |
| `FRONTEND_URL` | URL de produção do aplicativo web, sem barra final; separe origens adicionais por vírgula |

`DATABASE_URL` tem prioridade sobre `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`. Os campos separados continuam disponíveis para PostgreSQL local. Copie o host e o usuário exatamente como aparecem no painel. Se a senha tiver caracteres reservados de URL, codifique-os na URI.

Para gerar uma chave JWT, execute no computador e copie o resultado para a Vercel:

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(48).toString('hex'))"
```

A API usa um pool PostgreSQL de uma conexão por instância e consultas parametrizadas, compatíveis com o Transaction pooler. As imagens ficam em `public/assets` para que a Vercel as sirva pelo CDN. A mesma pasta é usada pelo Express local.

No `pg`, a compatibilidade depende de não fornecer `name` nos objetos de consulta; o projeto usa `pool.query(sql, valores)`, sem esse campo. Não é necessário adicionar `prepare: false` ou `pgbouncer=true`, que são configurações de outras bibliotecas. Também não há dependência de `SET`, `LISTEN`, tabelas temporárias ou estado de sessão nas consultas da API.

Use a URI do Transaction pooler, normalmente na porta `6543`, com o usuário `postgres.REFERENCIA_DO_PROJETO`, exatamente como aparece no painel. O driver mantém SSL habilitado com `DB_SSL=true`; na configuração atual, criptografa a conexão sem exigir validação da CA. Evite adicionar `sslmode`, `sslcert`, `sslkey` ou `sslrootcert` à URI: no `pg`, esses parâmetros substituem a configuração `ssl` do código.

Para verificar a conexão real, depois de preencher apenas o `.env` local:

```powershell
npm.cmd run db:check
```

Esse comando só lê a estrutura e a quantidade de questões. Ele não imprime a URI, senha ou usuários e não modifica o banco.

Teste `https://SUA-API.vercel.app/api`, `/api/questoes?nomea=Literatura` e `/assets/img6.png`. No Insomnia/Postman, faça `POST /api/auth/login` com JSON `{ "email": "seu@email.com", "password": "sua senha" }`; a resposta válida contém `token`. `GET /api/auth/sessao` exige `Authorization: Bearer TOKEN`.

Use o domínio de produção público. Uma implantação de Preview protegida pela Vercel pode impedir o acesso pelo aplicativo. Depois de alterar as variáveis, publique novamente a API. O deploy não executa o SQL: instale-o primeiro no serviço de banco.

## Publicar o aplicativo

Crie um segundo projeto na Vercel com **Root Directory: `Mobile`** e defina `EXPO_PUBLIC_API_URL` como a URL HTTPS da API. O `Mobile/vercel.json` configura o build e as rotas da versão web. Consulte o [guia do aplicativo](../Mobile/README.md#publicar-na-vercel).

## Execução local e testes

```powershell
Copy-Item .env.example .env
# Preencha a conexão e JWT_SECRET em .env.
npm.cmd start
npm.cmd test
```

Os testes importam o SQL real em PostgreSQL embarcado (PGlite) e verificam questões, criação e autenticação de usuários, hashes, duplicidade de e-mail, migrações e bloqueio de leitura pública da tabela de senhas. Credenciais de teste ficam apenas no banco temporário dos testes.

Referências: [Express na Vercel](https://vercel.com/docs/frameworks/backend/express), [conexão PostgreSQL no Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres) e [publicação web do Expo na Vercel](https://docs.expo.dev/guides/publishing-websites/#vercel).

As variáveis obrigatórias, opcionais e automáticas dos dois projetos estão listadas em [`DEPLOY.md`](../DEPLOY.md).
