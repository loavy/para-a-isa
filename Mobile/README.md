# Hub do Conhecimento — aplicativo

Aplicativo Android, iOS e web em React Native com Expo e TypeScript. As telas usam componentes React Native (`View`, `Text`, `TextInput`, `Pressable`, `FlatList` e `Modal`), com navegação por Expo Router. A versão web usa React Native Web e pode ser publicada na Vercel. O aplicativo consome a API da pasta `BackEnd`, que consulta o PostgreSQL criado por `bd_LP.sql`.

```text
Aplicativo React Native → API Node.js/Express → PostgreSQL
```

React Native implementa a interface do aplicativo. O servidor continua necessário para consultar o banco sem colocar a senha do PostgreSQL no celular. O arquivo SQL deve ser executado no servidor de banco, uma única vez em um banco vazio.

## Funcionalidades

- Login com os usuários da tabela `usuario`; token salvo no SecureStore em Android/iOS e no armazenamento local do navegador na web.
- Validação da sessão salva ao reabrir o aplicativo e opção de sair.
- Início com apresentação do projeto e acesso às duas áreas.
- Questões separadas por Gramática e Literatura.
- Filtros por tema, banca e dificuldade, com opções carregadas do banco.
- Enunciados e alternativas com respostas expansíveis, comentários, imagens e links para materiais de apoio.
- Carregamento, mensagens de erro, nova tentativa e atualização ao puxar a lista.

A interface preserva o visual do site em `FrontEnd`: imagem de fundo, fontes Bree Serif e Fugaz One, barra de navegação superior, cores, textos e filtros. Os arquivos das fontes e suas licenças ficam em `assets/fonts`. A abertura das respostas fica na memória enquanto a tela está aberta. O SQL tem uma tabela de usuários com e-mail e hash da senha. Histórico de respostas e sincronização de progresso não fazem parte do banco fornecido.

## 1. Preparar o banco

Instale PostgreSQL, crie um banco vazio chamado `bd_lp` e execute o arquivo `bd_LP.sql`, na raiz do repositório, pelo Query Tool do pgAdmin ou pelo `psql`:

```powershell
createdb -U postgres bd_lp
psql -U postgres -d bd_lp -v ON_ERROR_STOP=1 -f .\bd_LP.sql
```

O script cria seis tabelas, incluindo `usuario`, a view `filtragem` e carrega 30 questões. Ele usa uma transação e não apaga tabelas existentes. Para repetir a instalação, utilize outro banco vazio. Também é possível executá-lo no SQL Editor de um projeto Supabase com esquema vazio. Se já importou as questões, execute somente `BackEnd/sql/criar-usuarios.sql` e `BackEnd/sql/atualizar-filtragem.sql`.

## 2. Iniciar a API

Em um terminal na raiz do repositório:

```powershell
cd BackEnd
npm.cmd ci
Copy-Item .env.example .env
```

Edite `BackEnd/.env` com a conexão PostgreSQL e uma chave longa e aleatória em `JWT_SECRET`. Pode usar `DATABASE_URL` ou os campos `DB_HOST`, `DB_USER` etc. `DB_SSL=false` é para PostgreSQL local; use `DB_SSL=true` para Supabase. Entre com uma conta já cadastrada no banco. Para outras contas, execute `npm.cmd run usuario:criar -- seu@email.com "Seu Nome"`, dentro de `BackEnd`. Para gerar um INSERT para o SQL Editor, use `usuario:sql` no lugar de `usuario:criar`. Guarde cargas com credenciais na pasta local `.private/`. O [guia da API](../BackEnd/README.md) detalha as opções.

```powershell
npm.cmd start
```

A API atende na porta `3000`. Verifique `http://localhost:3000/api` no computador. Esse endereço confirma o servidor; a consulta a `/api/questoes` verifica a conexão com o banco.

## 3. Iniciar o aplicativo

Abra outro terminal na raiz:

```powershell
cd Mobile
npm.cmd ci
Copy-Item .env.example .env
```

Edite `Mobile/.env` com o endereço da API. Use uma das opções:

| Onde o aplicativo está rodando | `EXPO_PUBLIC_API_URL` |
| --- | --- |
| Celular na mesma rede Wi-Fi | `http://IP_DO_COMPUTADOR:3000` |
| Emulador Android do Android Studio | `http://10.0.2.2:3000` |
| Simulador iOS no Mac | `http://localhost:3000` |
| API publicada | URL HTTPS da API atualizada |

No Windows, execute `ipconfig` e procure o IPv4 do adaptador Wi-Fi ativo. No celular, `localhost` se refere ao próprio celular. Permita o acesso à porta `3000` na rede local se o Firewall do Windows bloquear a API.

```powershell
npm.cmd start
```

Abra o projeto no Expo Go compatível com SDK 58, usando o QR code, ou pressione `a` para abrir no emulador Android já instalado. O simulador iOS exige macOS. Entre com o e-mail e a senha da conta criada na tabela `usuario`. Para abrir no navegador durante o desenvolvimento, use `npm.cmd run web`.

Depois de alterar `.env`, reinicie o Expo. Se necessário, execute `npm.cmd start -- --clear`. As variáveis `EXPO_PUBLIC_*` são visíveis no aplicativo; somente a URL da API deve ficar ali. Credenciais do banco e a chave JWT ficam no backend.

O Node.js deve atender aos requisitos do SDK 58. O projeto foi verificado com Node.js 26.13.0. Os comandos usam `npm.cmd` para funcionar no PowerShell mesmo quando a execução de `npm.ps1` está bloqueada; em macOS/Linux, use `npm`.

## Publicar na Vercel

Use dois projetos Vercel no mesmo repositório:

| Projeto | Root Directory | Configuração |
| --- | --- | --- |
| API | `BackEnd` | Siga o [guia da API e do banco](../BackEnd/README.md) |
| Aplicativo web | `Mobile` | O arquivo `vercel.json` usa `npm run build:web`, com saída `dist` |

No projeto `Mobile`, defina `EXPO_PUBLIC_API_URL` com a URL HTTPS de produção da API, por exemplo `https://SUA-API.vercel.app`, antes de publicar. No projeto `BackEnd`, defina `FRONTEND_URL` com o domínio de produção do aplicativo web. As variáveis públicas entram no JavaScript durante o build: depois de alterá-las, faça um novo deploy.

A Vercel publica a versão web acessível por link, usando as mesmas telas React Native. Para distribuir um APK Android ou um aplicativo iOS, faça também uma compilação nativa com Expo/EAS.

## API utilizada

| Método | Endereço | Uso |
| --- | --- | --- |
| POST | `/api/auth/login` | Recebe `{ "email": "…", "password": "…" }` e retorna `{ "token": "…" }` |
| GET | `/api/auth/sessao` | Valida `Authorization: Bearer TOKEN` e retorna o e-mail |
| GET | `/api/questoes?nomea=Gramática` | Retorna questões da área |
| GET | `/api/questoes?nomea=Literatura&nomet=Romantismo` | Combina área e tema |
| GET | `/api/questoes/filtros?nomea=Literatura` | Retorna `{ "temas": [], "bancas": [], "dificuldades": [] }` |
| GET | `/assets/img6.png` | Imagem usada em um enunciado |

Filtros adicionais: `instituicao` e `nomed`. A API mantém a pesquisa parcial existente para tema, banca e dificuldade; por exemplo, `ENEM` também encontra `ENEM PPL`. O filtro de área é exato. O app envia o JWT nas requisições; a rota de sessão exige o token. As rotas de leitura de questões mantêm o acesso público do site original.

Se usar uma API publicada, publique também as alterações da pasta `BackEnd`. Em banco já preenchido pelo SQL original, execute apenas [`BackEnd/sql/atualizar-filtragem.sql`](../BackEnd/sql/atualizar-filtragem.sql): ele atualiza a view sem recriar tabelas ou reinserir questões. Não execute novamente a carga de questões. O aplicativo precisa de `ano`, `imagem` e `alt_a` até `alt_e` na resposta.

## Verificação

Na pasta `Mobile`:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npx.cmd expo export --platform android --platform ios
```

O último comando gera os bundles JavaScript e os assets em `dist`; não gera um APK/IPA. Para testar a interface, use Expo Go ou um emulador. Para distribuir um aplicativo instalável, configure uma compilação nativa com Expo/EAS ou as ferramentas Android/iOS.

Na pasta `BackEnd`, `npm.cmd test` executa os testes de login, sessão, CORS e filtros. A integração com SQL usa PGlite (PostgreSQL embarcado) apenas nos testes, importa o arquivo real e verifica seus dados. Em execução normal, a API usa `pg` para conectar ao PostgreSQL configurado.

Documentação de referência: [Expo Router](https://docs.expo.dev/router/installation/), [SecureStore no SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/securestore/) e [rede no React Native](https://reactnative.dev/docs/network).
