# Hub do Conhecimento — Banco de Questões

Aplicativo de Língua Portuguesa em React Native com Expo, para Android, iOS e web. Permite consultar questões de Gramática e Literatura, filtrar por matéria, banca e dificuldade e abrir respostas comentadas e materiais de apoio.

O aplicativo consome a API Node.js/Express, conectada ao PostgreSQL no Supabase:

```text
Mobile (React Native) → BackEnd (API Express) → PostgreSQL
```

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `Mobile/` | Aplicativo, imagens, fontes e configuração de publicação web |
| `BackEnd/` | API, autenticação, acesso ao banco e imagens das questões |
| `bd_LP.sql` | Estrutura PostgreSQL e carga das 30 questões, sem credenciais |
| `BackEnd/sql/` | Atualizações de estrutura para bancos existentes |
| `testes/` | Testes da API e da integração com SQL |
| `scripts/` e `.githooks/` | Verificação de credenciais antes de commit e push |
| `DEPLOY.md` | Configuração de GitHub, Supabase e Vercel |

## Executar o aplicativo

Na pasta `Mobile`:

```powershell
npm.cmd ci
# Se ainda não tiver .env, copie .env.example e configure EXPO_PUBLIC_API_URL.
npm.cmd run web
```

Para abrir pelo Expo no Android/iOS, use `npm.cmd start`. O [guia do aplicativo](./Mobile/README.md) explica a configuração local e o acesso por celular.

## Executar a API

Na pasta `BackEnd`:

```powershell
npm.cmd ci
# Configure a conexão PostgreSQL e JWT_SECRET no .env local.
npm.cmd start
```

Consulte o [guia da API](./BackEnd/README.md) para criar contas, verificar a conexão e instalar ou atualizar o SQL.

## Verificar e publicar

Na pasta `BackEnd`, execute `npm.cmd test`. Na pasta `Mobile`, execute `npm.cmd run typecheck`, `npm.cmd run lint` e `npm.cmd run build:web`.

Na Vercel, use dois projetos: um com Root Directory `BackEnd` e outro com Root Directory `Mobile`. As variáveis necessárias e a ordem de publicação estão em [DEPLOY.md](./DEPLOY.md).

Credenciais e arquivos `.env` ficam fora do Git. Somente os modelos `.env.example`, sem valores reais, são versionados. Dependências instaladas e saídas de build também são ignoradas. As licenças das fontes usadas no aplicativo estão em `Mobile/assets/fonts`.

## Grupo MegaMind — integrantes

- Beatryz Caroline dos Santos Rodrigues
- Beatriz Santos de Oliveira
- Pietra Del Vecchio Pivatti
- Isadora Gregatti Danelon
- Marcela Pereira da Cruz
