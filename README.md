# whereis1ce

Aplicação web React + TypeScript para alertas comunitários geolocalizados, com arquitetura clean por feature.

## Stack

- Vite + React + TypeScript
- Firebase Firestore
- Mapbox GL JS
- React Router
- i18next (`pt`, `en`, `es`)

## Arquitetura

Estrutura principal:

```txt
src/
  core/
    firebase.ts
    i18n.ts
    providers/
    styles/
  shared/
    ui/
    utils/
  routes/
    AppRouter.tsx
  features/
    auth/
      domain/
      data/
      repository/
      command/
      state/
      presentation/
    alerts/
      domain/
      data/
      repository/
      command/
      state/
      presentation/
```

## Requisitos

- Node.js 20+
- Conta Firebase com Firestore habilitado
- Token Mapbox

## Setup

1. Instale dependências:

```bash
npm install
```

2. Copie variáveis:

```bash
cp .env.example .env
```

3. Preencha os valores Firebase e Mapbox no `.env`.

4. Rode localmente:

```bash
npm run dev
```

## Fluxos implementados

- Leitura pública de alertas em tempo real (`onSnapshot`).
- Criação de alertas sem login (anônimo).
- Mapa inicial centrado nos EUA (`[-100.04, 38.907]`, zoom `3.5`).
- Alertas renderizados como círculos geográficos (polígonos) com raio em metros.
- Formulário flutuante com tipo, descrição e raio.
- Internacionalização em português, inglês e espanhol.

## Deploy Firebase

Build:

```bash
npm run build
```

Deploy:

```bash
firebase deploy
```

Arquivos de deploy incluídos:

- `firebase.json`
- `.firebaserc`
- `firestore.rules`

## Segurança Firestore

Regra atual da coleção `alerts`:

- `read`: público
- `create`: público
- `update/delete`: bloqueado

## Documentação adicional

- `docs/legal-politico-pt.md`
- `docs/legal-political-en.md`
- `docs/legal-politico-es.md`

## Licença

Ver arquivo `LICENSE` no repositório.
