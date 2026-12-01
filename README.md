# Zenith

Plataforma de aprimoramento pessoal (Personal Growth Manager): metas, registro de progresso e métricas em um único dashboard. Projeto acadêmico UNICESUSC – ADS21.

## Stack

- **Front:** React (Vite) + TypeScript + Bootstrap
- **Back:** Node.js + Express + TypeScript
- **Banco:** PostgreSQL + Prisma
- **Auth:** JWT + bcrypt

## Rodando localmente

Pré-requisitos: Node.js 22+ e PostgreSQL com um banco chamado `zenith`.

### Back-end

```bash
cd backend
cp .env.example .env     # só na primeira vez: preencha DATABASE_URL e JWT_SECRET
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
- Requisições de teste: `backend/api-checks/*.http` (extensão REST Client do VS Code). Os `.json` ao lado descrevem os casos e o resultado esperado.
- O envio de e-mail é **simulado**: os links de confirmação e de redefinição de senha aparecem no terminal do back-end.

## Onde cada coisa fica

| Pasta | Conteúdo |
|---|---|
| `backend/prisma` | Tabelas (`schema.prisma`) e histórico de mudanças (`migrations`) |
| `backend/src/modules/<feature>` | `routes` (endereços e Swagger) → `controller` (HTTP) → `service` (regras e banco) |
| `backend/src/config` | Variáveis de ambiente e **regras de negócio ajustáveis** (`regras.ts`) |
| `backend/src/middlewares` | Autenticação e o único tratador de erros |
| `backend/test` | Testes das regras puras (`npm test`) |
| `frontend/src/pages` | Uma tela por arquivo |
| `frontend/src/components` | Pedaços de tela reaproveitados |
| `frontend/src/services` | Chamadas à API (só `api.ts` usa `fetch`) |
| `frontend/src/styles` | Tokens de cor (`tokens.css`) e ajustes do Bootstrap |
| `frontend/public/favicon.svg` | Ícone da aba com a marca. Única exceção à regra "sem hex solto": um SVG de favicon não lê `var()`, então usa as cores de `--zn-bg` e `--zn-text` escritas por extenso |

Para entender uma funcionalidade, leia nesta ordem: o model no `schema.prisma`, `routes.ts` e `service.ts` do módulo, e depois a tela em `pages`.

## Estado do projeto

| Funcionalidade | Situação |
|---|---|
| RF-001 / US-001 Cadastro | Pronto (e-mail simulado) |
| RF-002 / US-002 Login | Pronto: bloqueio após 5 tentativas e redefinição de senha (e-mail simulado) |
| RF-004 / US-004 Metas | Pronto, com limite de 5 metas ativas no plano gratuito |
| RF-005 Registros | Pronto |
| RF-003 / US-003 Dashboard | Pronto |
| RF-006 Relatórios | Primeira versão: 7, 30 e 90 dias, comparados ao período anterior |
| RF-007 Planos | Não iniciado |
| RF-008, RF-009 / US-005 | Não iniciados |

### Requisitos não funcionais

| RNF | Situação |
|---|---|
| 001 Desempenho (< 2 s com 1.000 simultâneos) | **Não atendido** no teste local: p95 de 3,4 a 4,5 s (100 simultâneos: ~0,5 s) |
| 002 Segurança | Parcial: bcrypt e isolamento por usuário; TLS e dados em repouso dependem do deploy |
| 003 Usabilidade (3 min) | A medir com uma pessoa real |
| 005 Compatibilidade | Testado no Edge (desktop e largura de celular); falta Safari e aparelho real |
| 006 Cobertura ≥ 70% | Não atendido; falta escolher o framework de teste |

## Decisões a confirmar

Valores em `backend/src/config/regras.ts`:

- Bloqueio de login: 15 minutos. Link de redefinição: 30 minutos. Sessão: 1 hora.
- Limite do plano gratuito: 5 metas ativas.
- "Hoje" é o dia no horário de Brasília.
- Dias seguidos: se hoje ainda não tem registro, a sequência até ontem continua contando.
- Uma meta que atinge o alvo **não** é concluída sozinha: o usuário decide.

## Antes de publicar (deploy)

- Escolher o provedor de e-mail e substituir `backend/src/lib/email.ts` (hoje o link, com o token, vai para o terminal).
- Limitar requisições em cadastro, login e "esqueci minha senha".
- Servir o front com `/api` apontando para o back (ou configurar CORS) e redirecionar todas as rotas para o `index.html`.
- Decidir se o `/docs` fica público.

## Scripts úteis

| Onde | Comando | O que faz |
|---|---|---|
| backend | `npm test` | Testes (`node:test`, já vem no Node) |
| backend | `npm run typecheck` | Checa os tipos sem gerar arquivos |
| backend | `npm run build` / `npm start` | Compila e roda a versão de produção |
| frontend | `npm run lint` | Roda o ESLint |
| frontend | `npm run build` | Gera o build de produção |

## Convenções

- Commits: `feat:`, `fix:`, `style:`
- Branches: `feature/nome-da-tela`
- Ordem de construção de cada funcionalidade: **Banco → Back (testado) → Front**
