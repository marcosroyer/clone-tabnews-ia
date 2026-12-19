# AGENTS.md

## Visão geral

Clone do [TabNews](https://tabnews.com.br) — plataforma brasileira de conteúdos sobre programação e tecnologia — implementado com o auxílio de agentes de IA.

## Stack

- **Framework**: Next.js (App Router)
- **Linguagem**: JavaScript (sem TypeScript)
- **UI**: React, estilização mínima via CSS global em `app/globals.css`

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm start` — servidor de produção
- `npm run lint` — verifica o código com ESLint
- `npm run format` — formata os arquivos com Prettier
- `npm test` — build de produção, sobe o servidor, roda os testes E2E e desliga o servidor

## Convenções

- Comunicação e documentação em português (pt-BR).
- Toda rota precisa de um teste E2E que acesse o servidor de verdade e o banco de verdade (build de produção via `npm test`), sem mocks.
