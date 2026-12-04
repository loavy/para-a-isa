# GitHub, Supabase e Vercel

Destino Git confirmado: [loavy/para-a-isa](https://github.com/loavy/para-a-isa), repositório privado. O repositório original do grupo é mantido como `upstream`; `origin` aponta para o destino confirmado. A branch de produção é `main`.

O PostgreSQL já criado no Supabase permanece como banco do aplicativo. O deploy do código não executa o SQL, não apaga questões e não modifica contas existentes.

## Proteção de arquivos

O `.gitignore` exclui `.env` e suas variantes, pastas de credenciais, chaves privadas, arquivos de banco e cargas privadas, além de `node_modules`, `.expo`, `.vercel` e `dist`. Somente os modelos `.env.example`, sem valores reais, são versionados. A carga inicial de usuário foi preservada em `.private/usuario-inicial.sql`, apenas no computador; a pasta fica fora do Git.

Há também uma verificação de conteúdo em `scripts/check-secrets.cjs`. Ela examina o índice Git e bloqueia padrões de tokens, chaves, URIs com senha e hashes bcrypt, sem imprimir os valores. Não substitui a revisão humana de arquivos com formatos desconhecidos. As credenciais fictícias dos testes são independentes do banco de produção.

Para ativar os hooks depois de clonar o projeto em outro computador:

```powershell
git config core.hooksPath .githooks
```

Para preparar alterações futuras:

```powershell
git add .
node scripts/check-secrets.cjs
git diff --cached --stat
git commit -m "Descreva a alteração"
git push origin main
```

Nunca cole a connection string em arquivos versionados, mensagens de commit ou na configuração do remote. Ela fica no `.env` local ignorado e nas variáveis do projeto **BackEnd** na Vercel.

## Dois projetos Vercel

Importe o mesmo repositório privado duas vezes. Na integração GitHub da Vercel, conceda acesso ao repositório `loavy/para-a-isa`.

| Projeto | Root Directory | Framework / build | Saída |
| --- | --- | --- | --- |
| API | `BackEnd` | Express, pelo `BackEnd/vercel.json`; instalação npm | Função gerenciada pela Vercel |
| Aplicativo web | `Mobile` | Other; `npm ci` e `npm run build:web`, pelo `Mobile/vercel.json` | `dist` |

Selecione `main` como Production Branch. O projeto `Mobile` é a versão web das telas React Native. Android/iOS continuam disponíveis por compilação nativa separada.

## Variáveis do BackEnd

Configure no projeto Vercel cuja Root Directory é `BackEnd`:

| Variável | Necessidade | Valor de produção | Sensível? |
| --- | --- | --- | --- |
| `DATABASE_URL` | Obrigatória na configuração com URI | Connection string do **Transaction pooler** copiada do Supabase, com a senha real do PostgreSQL | Sim |
| `JWT_SECRET` | Obrigatória para login e sessão | Chave aleatória longa, gerada uma vez e mantida somente no servidor | Sim |
| `DB_SSL` | Recomendada explicitamente; padrão habilitado | `true` | Não |
| `FRONTEND_URL` | Recomendada para restringir CORS | URL HTTPS do projeto Mobile, sem barra final; outras origens separadas por vírgula | Não |

`FRONTEND_URL` ausente permite qualquer origem no CORS; em produção, preencha com o domínio do aplicativo. O código também aceita as origens locais `http://localhost:8081` e `http://127.0.0.1:8081`.

Copie a URI do painel em **Connect → Transaction pooler**. Normalmente ela usa porta `6543` e usuário `postgres.REFERENCIA_DO_PROJETO`. Não publique a URI neste documento. Codifique caracteres reservados da senha como componente de URL; copie os demais campos sem inventar host ou região.

O `pg` usa consultas sem `name`, sem prepared statements nomeados. O pool fica no escopo do módulo, com `max: 1`, timeout de conexão e liberação do processo quando o pool fica ocioso. As consultas da API não dependem de estado de sessão. Isso é compatível com o Transaction pooler. A configuração atual de SSL exige criptografia, sem validação da CA; evite parâmetros `sslmode`, `sslcert`, `sslkey` e `sslrootcert` na URI, pois podem substituir o objeto SSL do driver.

Como alternativa à URI, o servidor também aceita:

| Variável | Quando usar |
| --- | --- |
| `DB_HOST` | Host do banco/pooler, se `DATABASE_URL` estiver vazia |
| `DB_PORT` | Porta; `6543` no Transaction pooler, `5432` no PostgreSQL local; padrão `5432` |
| `DB_NAME` | Nome do banco; normalmente `postgres` no Supabase |
| `DB_USER` | Usuário completo do pooler |
| `DB_PASSWORD` | Senha do PostgreSQL, somente no servidor |

Preencha a URI **ou** esses cinco campos. `DATABASE_URL` tem prioridade. `PORT` é usado no desenvolvimento local, com padrão `3000`; não precisa ser definido na Vercel. `NODE_ENV` é gerenciado pela hospedagem. `AUTH_USER` e `AUTH_PASSWORD` não são usados: o login consulta `usuario` no banco.

Para gerar o segredo JWT no computador e copiá-lo diretamente para a Vercel:

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(48).toString('hex'))"
```

## Variáveis do Mobile

Configure no projeto Vercel cuja Root Directory é `Mobile`:

| Variável | Necessidade | Valor | Sensível? |
| --- | --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | Obrigatória no build de produção web | URL HTTPS de produção do projeto BackEnd, sem barra final | Não; entra no JavaScript público |

Nenhuma senha, chave do Supabase, `DATABASE_URL` ou `JWT_SECRET` entra no projeto Mobile. Não são necessárias `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` ou `VITE_API_URL` nessa arquitetura. O aplicativo chama a API Express.

## Ordem de publicação

1. Importe `BackEnd`, configure `DATABASE_URL`, `DB_SSL=true` e `JWT_SECRET` e faça o deploy. A conta e as tabelas já devem existir no Supabase.
2. Anote a URL de produção da API e teste `/api`, `/api/questoes?nomea=Literatura` e `/assets/img6.png`.
3. Importe `Mobile`, configure `EXPO_PUBLIC_API_URL` com essa URL e publique.
4. Copie a URL de produção de Mobile para `FRONTEND_URL` no BackEnd e faça um novo deploy da API.
5. Teste login, questões, filtros e saída na URL pública de Mobile. O login usa a senha do usuário da tabela `usuario`, que é diferente da senha do PostgreSQL da connection string.

Configure as variáveis em **Settings → Environment Variables → Production**. Para Preview, configure os valores também nesse ambiente e autorize sua origem no CORS se for testar o frontend de Preview. Use os domínios de produção públicos: uma URL de Preview protegida pela Vercel pode impedir o acesso pelo aplicativo.

Alterações nas variáveis só entram em um novo deploy. No Mobile, `EXPO_PUBLIC_API_URL` é incorporada no build.

## Verificar a conexão sem expor credenciais

Se quiser testar o banco a partir do computador, preencha `BackEnd/.env` local e execute:

```powershell
cd BackEnd
npm.cmd run db:check
```

O comando somente verifica as tabelas e conta as questões. Os testes automatizados usam PostgreSQL embarcado temporário; eles não comprovam a conexão com o seu projeto Supabase. Não é necessário enviar a connection string pelo chat para fazer a configuração na Vercel.

Referências: [Transaction pooler e node-postgres](https://supabase.com/kb/troubleshooting/disabling-prepared-statements-qL8lEL), [SSL no pg](https://node-postgres.com/features/ssl), [Express na Vercel](https://vercel.com/docs/frameworks/backend/express), [variáveis na Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables).
