# Zenith

Plataforma de aprimoramento pessoal (Personal Growth Manager): metas, registro de progresso e métricas em um único dashboard. Projeto acadêmico UNICESUSC – ADS21.

## Stack

- **Front:** React (Vite) + TypeScript + Bootstrap
- **Back:** Node.js + Express + TypeScript
- **Banco:** PostgreSQL + Prisma
- **Auth:** JWT + bcrypt

## Rodando localmente

Pré-requisitos: Node.js 20+ e PostgreSQL com um banco chamado `zenith`.

### Back-end

```bash
cd backend
cp .env.example .env     # preencha DATABASE_URL e JWT_SECRET
npm install
npx prisma migrate dev   # cria/atualiza as tabelas
npm run dev              # http://localhost:3000
```

### Front-end

```bash
cd frontend
npm install
npm run dev              # http://localhost:5173 (o proxy /api aponta para o back)
```

Deixe os dois rodando, cada um em um terminal.

- Documentação da API (Swagger): http://localhost:3000/docs
- Requisições de teste: pasta `backend/requests/`
- O envio de e-mail é simulado: o link de confirmação aparece no terminal do back-end.

## Onde cada coisa fica

| Pasta | Conteúdo |
|---|---|
| `backend/prisma` | Tabelas (`schema.prisma`) e histórico de mudanças (`migrations`) |
| `backend/src/modules/<feature>` | `routes` (endereços) → `controller` (HTTP) → `service` (regras e banco) |
| `backend/src/routes` e `services` | Metas e dashboard, que ainda vão migrar para `modules` |
| `frontend/src/pages` | Uma tela por arquivo |
| `frontend/src/components` | Pedaços de tela reaproveitados |
| `frontend/src/services` | Chamadas à API |

## Estado do projeto

| Funcionalidade | Situação |
|---|---|
| RF-001 Cadastro | Pronto (e-mail simulado) |
| RF-002 Login | Parcial: falta bloqueio e redefinição de senha |
| RF-004 Metas | Parcial: faltam status, prazo, unidade e limite do plano |
| RF-005 Registros | Só a tabela |
| RF-003 Dashboard | Parcial |
| RF-007 Planos | Não iniciado |

## Scripts úteis

| Onde | Comando | O que faz |
|---|---|---|
| backend | `npm run typecheck` | Checa os tipos sem gerar arquivos |
| backend | `npm run build` / `npm start` | Compila e roda a versão de produção |
| frontend | `npm run lint` | Roda o ESLint |
| frontend | `npm run build` | Gera o build de produção |

## Convenções

- Commits: `feat:`, `fix:`, `chore:`, `style:`
- Branches: `feature/nome-da-tela`
- Ordem de construção de cada funcionalidade: **Banco → Back (testado no Postman) → Front**
