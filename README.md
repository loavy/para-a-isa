# Banco de Questões — React Native

Aplicativo de Língua Portuguesa em React Native com Expo e TypeScript, para Android, iOS e web. Consome a API já publicada, configurada por `EXPO_PUBLIC_API_URL`.

## Arquivos do aplicativo

- `Mobile/src/`: telas, componentes, navegação, autenticação e chamadas à API.
- `Mobile/assets/`: imagens, ícones, fontes e suas licenças.
- `Mobile/package.json` e `package-lock.json`: dependências e comandos.
- `Mobile/app.json`, `tsconfig.json` e `eslint.config.js`: configuração do Expo e verificação de código.
- `Mobile/vercel.json`: publicação da versão web.
- `Mobile/.env.example`: modelo da única variável pública necessária.

## Executar

Na pasta `Mobile`:

```powershell
npm.cmd ci
# Se ainda não existir .env, copie .env.example.
# Preencha EXPO_PUBLIC_API_URL com a URL HTTPS da API publicada.
npm.cmd start
```

Para abrir no navegador, execute `npm.cmd run web`. Entre com a conta já cadastrada no serviço.

## Verificar e publicar

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build:web
```

Na Vercel, use **Root Directory: Mobile**. Configure `EXPO_PUBLIC_API_URL` com a URL da API. O build e a saída `dist` já estão definidos em `vercel.json`.

O aplicativo usa componentes React Native; a versão web é gerada pelo React Native Web. Imagens, fontes, barra superior, filtros e questões preservam o visual original.

Arquivos `.env`, dependências instaladas, caches e saídas de build são ignorados pelo Git. As credenciais de banco e a chave JWT são gerenciadas no serviço da API.

## API externa

A versão anteriormente publicada da API foi preservada na branch `api-publicada`. O projeto da API na Vercel deve acompanhar essa branch, com Root Directory `BackEnd`; a branch `main` contém a entrega do aplicativo.

## Grupo MegaMind

- Beatryz Caroline dos Santos Rodrigues
- Beatriz Santos de Oliveira
- Pietra Del Vecchio Pivatti
- Isadora Gregatti Danelon
- Marcela Pereira da Cruz
