# DESIGN-SPEC — Redesign do front do Zenith

Branch `feature/redesign-front`. Quem implementa: dev front. Fonte de verdade visual continua sendo o `.claude/BRAND.md` (paleta, Inter, dark-first e tom de voz não mudam). Aqui só entra o que é **novo** ou **muda**.

## 1. Direção

O Zenith passa a ser um **workspace pessoal**: uma sidebar calma à esquerda, e à direita páginas com cara de documento — título grande, propriedades em lista, muito respiro e o número como protagonista. Menos "grade de cards", mais "páginas" com listas limpas e divisórias finas; cards só onde agrupam uma ideia (KPI, gráfico, formulário). Tudo navegável pelo teclado, com uma paleta de comandos (Ctrl/⌘ + K) para pular entre páginas e metas. Nada de recompensa: consistência aparece como número e gráfico.

| Inspiração | O que foi aproveitado |
|---|---|
| Notion | Sidebar com páginas fixas + lista de metas ativas (como a árvore de páginas); página de meta como documento com bloco de **propriedades** (rótulo à esquerda, valor à direita); lista de metas como "visão de lista" de banco de dados; ações secundárias escondidas em menu "⋯". |
| Obsidian | Paleta de comandos / troca rápida (Ctrl+K) com busca por nome; densidade controlada; sensação de "segundo cérebro" com tudo a um atalho; superfícies escuras em camadas sutis (bg → bg-2 → bg-3). |
| Figma Make "ZENITH-UI-Design" | **Não acessível**: a página devolveu só "Figma" (renderiza via JS / exige login) e o conector do Figma não está autenticado. Nada foi extraído; revisar este spec contra ele quando houver acesso (export em imagem/PDF serve). |
| BRAND.md (Linear/Raycast) | Faixa de KPIs em linha única, números tabulares, um azul por área, bordas em vez de sombras. |

## 2. Tokens

### 2.1 Tokens novos (adicionar UMA vez em `frontend/src/styles/tokens.css`, dentro do `:root`)

Todos derivados dos oficiais com `color-mix` (já usado no projeto). Nenhum hex novo.

```css
/* Superfícies em camadas */
--zn-bg-3: color-mix(in srgb, var(--zn-bg-2) 60%, var(--zn-border));      /* menu, popover, input em hover */
--zn-hover: color-mix(in srgb, var(--zn-text) 5%, transparent);             /* hover de linha/item */
--zn-selecionado: color-mix(in srgb, var(--zn-accent) 14%, transparent);    /* item ativo da sidebar, opção da paleta */
--zn-overlay: color-mix(in srgb, var(--zn-bg) 75%, transparent);            /* fundo de modal/offcanvas */

/* Ação: fundos que recebem texto branco (contraste AA, ver §6) */
--zn-accent-forte: color-mix(in srgb, var(--zn-accent) 85%, black);         /* ≈ 4,9:1 com branco */
--zn-accent-forte-hover: color-mix(in srgb, var(--zn-accent) 78%, black);   /* ≈ 5,6:1 */
--zn-danger-forte: color-mix(in srgb, var(--zn-danger) 80%, black);         /* ≈ 5,5:1 */

/* Fundos suaves semânticos (pílulas, alertas) */
--zn-accent-suave: color-mix(in srgb, var(--zn-accent) 12%, transparent);
--zn-success-suave: color-mix(in srgb, var(--zn-success) 12%, transparent);
--zn-warning-suave: color-mix(in srgb, var(--zn-warning) 12%, transparent);
--zn-danger-suave: color-mix(in srgb, var(--zn-danger) 12%, transparent);

/* Foco */
--zn-anel-foco: 0 0 0 2px var(--zn-bg), 0 0 0 4px var(--zn-accent);

/* Layout */
--zn-sidebar-largura: 248px;
--zn-conteudo-max: 1040px;   /* páginas de dados */
--zn-leitura-max: 720px;     /* páginas tipo documento (detalhe da meta, auth) */
--zn-topo-altura: 56px;      /* barra do celular */
--zn-transicao: 120ms ease-out;

/* Tipografia */
--zn-fs-xs: 0.75rem;    /* 12px  rótulo de seção da sidebar, eixo de gráfico */
--zn-fs-sm: 0.8125rem;  /* 13px  legenda, propriedades, pílula */
--zn-fs-base: 0.9375rem;/* 15px  corpo */
--zn-fs-md: 1rem;       /* 16px  h3, inputs no celular (evita zoom do iOS) */
--zn-fs-lg: 1.25rem;    /* 20px  h2 */
--zn-fs-xl: 1.875rem;   /* 30px  h1 */
--zn-fs-kpi: 2.25rem;   /* 36px  número de destaque */
```

Remover do `app.css` os `color-mix` soltos que passam a ter token (hover do `.btn-primary`, anel de foco, hover do gráfico) e trocar por estes.

### 2.2 Escala tipográfica (Inter 400/500/600/700, já carregada)

| Papel | Token | Peso | Altura de linha | Extra |
|---|---|---|---|---|
| h1 título de página | `--zn-fs-xl` (24px abaixo de `md`) | 700 | 1.2 | `letter-spacing: -0.02em` |
| h2 seção | `--zn-fs-lg` | 600 | 1.3 | `-0.01em` |
| h3 card/linha | `--zn-fs-md` | 600 | 1.4 | — |
| Corpo | `--zn-fs-base` | 400 | 1.6 | — |
| Legenda / propriedade | `--zn-fs-sm` | 500 | 1.5 | cor `--zn-text-2` |
| Rótulo de seção (sidebar) | `--zn-fs-xs` | 600 | 1.4 | cor `--zn-text-2`, **sem** caixa alta |
| KPI | `--zn-fs-kpi` (28px abaixo de `md`) | 600 | 1.1 | `tabular-nums` |

## 3. Shell do app (`LayoutApp`)

Substitui o `Cabecalho` atual no `AreaLogada` do `App.tsx`.

### 3.1 Desktop (≥ `lg`, 992px)

```
┌──────────────────────┬────────────────────────────────────────────────┐
│ Zenith               │                                                │
│                      │   Metas / Correr 50 km          (breadcrumb)   │
│ [⌕ Buscar…    Ctrl K]│   Correr 50 km                 [Registrar] [⋯] │
│                      │   Treino · prazo 31/12/2026                    │
│ ▦ Visão geral        │                                                │
│ ◎ Metas              │   ─────────────────────────────────────────    │
│ ▥ Relatórios         │   conteúdo da página (max 1040px, centrado     │
│                      │   à esquerda com padding 48px)                 │
│ Metas ativas         │                                                │
│ · Correr 50 km   60% │                                                │
│ · Ler 12 livros  25% │                                                │
│ + Nova meta          │                                                │
│                      │                                                │
│ ──────────────────── │                                                │
│ ⇥ Sair               │                                                │
└──────────────────────┴────────────────────────────────────────────────┘
```

- Sidebar fixa (`position: sticky; top: 0; height: 100vh; overflow-y: auto`), largura `--zn-sidebar-largura`, fundo `--zn-bg-2`, borda direita `--zn-border`, padding `--zn-space-4`.
- Marca: texto "Zenith" 16px/700 (o logo da Sprint 1 não está no repositório).
- Botão "Buscar…" abre a `PaletaComandos`; mostra o atalho `Ctrl K` (ou `⌘ K` no Mac, via `navigator.platform`) em `<kbd>`.
- Itens de navegação (`ItemNav`): altura 32px, raio `--zn-radius-sm`, ícone 16px + texto 14px/500 em `--zn-text-2`. Hover: fundo `--zn-hover`, texto `--zn-text`. Ativo: fundo `--zn-selecionado`, texto `--zn-text`, ícone `--zn-accent`, `aria-current="page"`.
- Seção "Metas ativas": dado real de `GET /metas?status=ATIVA` (`nome`, `percentual`). Cada linha: link para `/metas/:id`, nome truncado com reticências, percentual à direita em `--zn-fs-xs` tabular. Recarrega quando o `pathname` muda (o `useCallback` do `useDados` depende de `location.pathname`). Carregando: 3 linhas skeleton. Erro: "Não foi possível carregar." + link "Tentar de novo". Vazio: só o "+ Nova meta". Mais de 8 metas: mostrar 8 e "Ver todas" → `/metas`.
- "+ Nova meta" → `/metas?nova=1` (abre o formulário, ver §4.3).
- Rodapé: botão "Sair" (ícone + texto) com o mesmo estilo de item.

Área de conteúdo: `<main id="conteudo">`, padding `--zn-space-7` (48px) no topo e laterais, largura máxima `--zn-conteudo-max`.

### 3.2 Tablet e celular (< `lg`)

```
┌──────────────────────────────────────┐
│ [☰]  Zenith                    [⌕]   │  barra 56px, bg-2, borda inferior
├──────────────────────────────────────┤
│ Visão geral                          │
│ conteúdo, padding 16px (sm) / 24 (md)│
```

- Sidebar vira `Offcanvas` do react-bootstrap (`placement="start"`, mesma largura, mesmo componente `BarraLateral`), aberta pelo botão "Abrir menu" (ícone ☰, `aria-label`). Fecha ao navegar e com Esc. Backdrop `--zn-overlay`.
- Botão ⌕ abre a `PaletaComandos` (em tela cheia abaixo de `sm`).
- Uma só implementação da navegação: `BarraLateral` é renderizada fixa com `d-none d-lg-flex` e dentro do Offcanvas com `d-lg-none`.

### 3.3 Cabeçalho de página (`CabecalhoPagina`)

```
Metas / Correr 50 km                      ← trilha (opcional), legenda, links
Correr 50 km                [ação primária] [⋯]
Treino · prazo 31/12/2026                 ← subtítulo (opcional), legenda
```
- `mb` de `--zn-space-6`. Ações viram linha própria abaixo do título em < `sm` (`flex-wrap`), botão primário com `w-100` só no celular.

## 4. Telas

Convenções: **Carregando** = `Esqueleto` com a mesma forma do conteúdo (não spinner solto). **Erro** = `ErroCarregamento` (mensagem da API + "Tentar de novo"). **Vazio** = `Vazio` (frase + uma ação). Todas as datas via `formatarDia`, valores via `formatarValor`.

### 4.1 Autenticação (Login, Cadastro, Esqueci senha, Redefinir senha)

```
≥ lg                                             < lg
┌───────────────────────┬──────────────────┐     ┌──────────────────┐
│ Zenith                │  Entrar          │     │ Zenith           │
│                       │  E-mail [______] │     │ Entrar           │
│ A vida não é dividida │  Senha  [______] │     │ E-mail [______]  │
│ em aplicativos. É uma │  [   Entrar    ] │     │ Senha  [______]  │
│ só. E sua evolução    │  Criar conta ·   │     │ [    Entrar    ] │
│ também pode ser.      │  Esqueci a senha │     │ Criar conta      │
│                       │                  │     │ Esqueci a senha  │
│ — Metas, registros e  │                  │     └──────────────────┘
│   relatórios num lugar│                  │
│ — Seus dados são só   │                  │
│   seus                │                  │
└───────────────────────┴──────────────────┘
```

- `TelaAutenticacao` ganha o painel esquerdo (`d-none d-lg-flex`, fundo `--zn-bg-2`, borda direita). Formulário sem card: coluna de até 380px centrada verticalmente sobre `--zn-bg`. Inputs 44px de altura, fonte 16px.
- Painel esquerdo (copy exata): título "A vida não é dividida em aplicativos. É uma só. E sua evolução também pode ser." (22px/600). Lista com ícone `check` em `--zn-text-2`: "Metas, registros e relatórios num só lugar." · "Números reais, sem pontuação nem distração." · "Seus dados são só seus. Ninguém mais vê."
- Títulos e botões: Login "Entrar" / botão "Entrar" (enviando "Entrando…"). Cadastro "Criar conta" / "Criar conta" (enviando "Criando conta…"), abaixo do botão em legenda: "Depois você cria sua primeira meta. Leva menos de um minuto." Esqueci "Redefinir senha" / "Enviar link"; texto de apoio: "Informe o e-mail da conta. Se ele estiver cadastrado, enviaremos um link para criar uma nova senha." Redefinir "Nova senha" / "Salvar nova senha".
- Links: Login → "Criar conta" e "Esqueci minha senha"; Cadastro → "Já tenho conta"; demais → "Voltar ao login".
- Erros: em campo (texto abaixo, borda `--zn-danger`, `aria-describedby`); da API em `Alerta` danger acima do botão. Login: mensagem da API (genérica, vinda do back). Sucesso de Esqueci/Redefinir: `Alerta` success com `mensagem` do back.
- Senha: botão "Mostrar"/"Ocultar" dentro do campo (troca `type`), `aria-pressed`.
- Cadastro concluído → navegar para `/metas?nova=1` (hoje vai para `/metas`).
- Dados: `POST /usuarios` (nome, email, senha) · `POST /login` → `token` (o back também devolve `usuario.nome`, ver §7) · `POST /senha/esqueci` e `/senha/redefinir` → `mensagem`.

### 4.2 Visão geral (`/`, Dashboard) — `GET /dashboard`

```
Visão geral
Domingo, 30 de novembro                                    [Nova meta]

┌────────────┬────────────┬────────────┬────────────┐  FaixaKpi (1 card,
│ Metas ativas│Registros 7d│Registros 30d│Dias seguidos│  divisórias internas)
│ 3           │ 9          │ 31          │ 12          │
│ 2 concluídas│            │             │ com registro│
└────────────┴────────────┴────────────┴────────────┘

Evolução por meta                         Progresso recente
──────────────────────────────            ─────────────────────────
Correr 50 km           Treino             30/11  Correr 50 km  +5 km
▓▓▓▓▓▓▓▓░░░░░  30 de 50 km · 60%  [Registrar]  29/11  Ler 12 livros +1 livro
Ler 12 livros          Estudos            ...
▓▓▓░░░░░░░░░░  3 de 12 livros · 25%       Ver relatórios →
```

- Layout: `Row g-4`; evolução `lg={7}`, recentes `lg={5}`. KPI: `FaixaKpi` com 4 itens, `xs` 2×2, `lg` 1×4.
- Subtítulo: data de hoje do navegador, `toLocaleDateString('pt-BR', { weekday:'long', day:'numeric', month:'long' })`, primeira letra maiúscula.
- Mapeamento:
  | UI | Campo |
  |---|---|
  | Metas ativas / "N concluídas" | `metas.ativas` / `metas.concluidas` |
  | Registros em 7 dias / 30 dias | `registros.ultimos7Dias` / `registros.ultimos30Dias` |
  | Dias seguidos, detalhe "com registro" | `diasSeguidos` (só número; 0 mostra "0", detalhe "Registre hoje para começar a contagem") |
  | Linhas de evolução | `evolucao[]`: `id, nome, categoria, progresso, valorAlvo, unidade, percentual, status` |
  | Progresso recente | `recentes[]`: `data, metaId, metaNome, valor, unidade` |
- Linha de evolução (`LinhaMeta` variante `compacta`): nome (link) + categoria em legenda à direita; `BarraProgresso`; botão secundário pequeno "Registrar" → `/metas/:id#registrar`. Hover da linha: `--zn-hover`.
- Progresso recente: lista sem card, divisória `--zn-border` entre itens; data em legenda tabular à esquerda (`dd/mm`), nome da meta (link), valor `+5 km` à direita tabular. Rodapé: link "Ver relatórios".
- **Primeiro acesso** (`metas.ativas === 0 && metas.concluidas === 0 && recentes.length === 0`): no lugar das duas colunas, `PrimeirosPassos`:
  > **Comece por uma meta**
  > 1. Crie uma meta com um valor-alvo. Ex.: correr 50 km no mês.
  > 2. Registre o progresso quando fizer algo por ela.
  > 3. Acompanhe aqui a evolução e a consistência.
  > [Criar primeira meta] → `/metas?nova=1`
  (Lista numerada simples, sem checkboxes nem barra de "onboarding completo".)
- Vazios parciais: evolução vazia (mas há concluídas) → "Nenhuma meta ativa agora." + "Criar meta". Recentes vazio → "Nenhum registro ainda. Abra uma meta para registrar o progresso."
- Carregando: faixa de KPI com 4 blocos skeleton + 3 linhas skeleton em cada coluna.

### 4.3 Metas (`/metas`) — `GET /metas?status=`, `POST/PUT/DELETE /metas/:id`

```
Metas                                                       [Nova meta]
[Ativas] [Concluídas] [Arquivadas] [Todas]          ← FiltroSegmentado

Nome                       Categoria   Prazo       Progresso          
─────────────────────────────────────────────────────────────────────
Correr 50 km     (Ativa)   Treino      31/12/2026  ▓▓▓▓░ 60%  [Registrar][⋯]
  30 de 50 km
Ler 12 livros    (Ativa)   Estudos     —           ▓░░░░ 25%  [Registrar][⋯]
```

- Lista (`LinhaMeta` variante `completa`) dentro de um card sem padding, linhas com divisória. Em < `md`: cada linha vira bloco empilhado — nome + pílula; legenda "Treino · prazo 31/12/2026"; barra + "30 de 50 km · 60%"; ações à direita do nome.
- Colunas ≥ `md`: Nome (link, h3 15px/600) + `PilulaStatus`; Categoria (`CATEGORIAS[categoria]`); Prazo (`formatarDia(prazo)` ou "—"); Progresso (barra 120px + `percentual`%, texto "progresso de valorAlvo unidade" em legenda abaixo do nome); Ações.
- Ações: "Registrar" (secundário pequeno) + `MenuAcoes` (⋯, `Dropdown` do react-bootstrap, `aria-label="Mais ações para {nome}"`): ATIVA → "Concluir", "Arquivar"; outros → "Reativar"; sempre "Editar" e, separado por divisória, "Excluir" em `--zn-danger`.
- Filtro: `FiltroSegmentado` (grupo de botões com `aria-pressed`) — "Ativas" (padrão), "Concluídas", "Arquivadas", "Todas". Em < `sm` rola horizontalmente.
- Formulário (`MetaForm`) passa para um `Modal` (`fullscreen="sm-down"`, `centered`). Título "Nova meta" / "Editar meta". Campos e copy atuais mantidos (Nome, Categoria, Valor-alvo, Unidade (opcional), Prazo (opcional)). Ajuda abaixo do valor-alvo: "Quanto você quer atingir. Ex.: 50". Botões "Criar meta"/"Salvar alterações" e "Cancelar". `?nova=1` na URL abre o modal "Nova meta" ao entrar (remover o parâmetro ao fechar).
- Após criar: fecha o modal, filtro volta para "Ativas", lista recarrega e mostra `Aviso` (toast discreto, canto inferior) "Meta criada." Editar → "Alterações salvas." Status → "Meta concluída." / "Meta arquivada." / "Meta reativada." Excluir → "Meta excluída."
- **Limite do plano** (403 do POST ou do "Reativar"): `Alerta` warning dentro do modal / no topo da lista, com a mensagem do back literalmente ("O plano gratuito permite até 5 metas ativas. Conclua ou arquive uma meta, ou faça upgrade para o plano Pro."). Nenhum contador "X de 5" — o back não entrega o limite nem o plano.
- Excluir: `ConfirmarAcao` (modal) — título "Excluir meta?", texto "“{nome}” e todos os registros dela serão apagados. Isso não pode ser desfeito.", botões "Cancelar" e "Excluir meta" (destrutivo).
- Vazios: Ativas/Todas sem itens → "Você ainda não tem metas ativas." + "Criar meta". Outros filtros → "Nenhuma meta concluída." / "Nenhuma meta arquivada." (sem botão).
- Carregando: 3 linhas skeleton. Erro: `ErroCarregamento`.

### 4.4 Detalhe da meta (`/metas/:id`) — `GET /metas/:id`, `GET/POST/PUT/DELETE /metas/:id/registros`

Página-documento, largura `--zn-leitura-max`.

```
Metas / Correr 50 km
Correr 50 km                                              [⋯]

Categoria     Treino                     ← BlocoPropriedades
Status        (Ativa)
Valor-alvo    50 km
Prazo         31/12/2026
Criada em     02/11/2026

┌ Progresso ─────────────────────────────────────────┐
│ 30 km                       de 50 km · 60%          │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░                      │
└────────────────────────────────────────────────────┘

Registrar progresso                       (id="registrar")
[Valor (km)____] [Data 30/11/2026] [Observação (opcional)________] [Registrar]

Histórico                                        12 registros
30/11/2026   +5 km     Treino leve no parque            [⋯]
29/11/2026   +3 km                                       [⋯]
```

- Mapeamento: propriedades ← `categoria`, `status`, `valorAlvo` + `unidade`, `prazo` (linha omitida se null), `criadoEm` (cortar para AAAA-MM-DD e `formatarDia`). Progresso ← `progresso` (KPI), `valorAlvo`, `percentual`. Histórico ← `data`, `valor`, `observacao`; contagem = `registros.length` ("1 registro"/"N registros"; o back limita a 200: se `length === 200`, legenda "Mostrando os 200 mais recentes.").
- Menu ⋯ do cabeçalho: mesmas ações da lista (Concluir/Arquivar/Reativar, Editar → modal `MetaForm`, Excluir → `ConfirmarAcao` e volta para `/metas`).
- `BlocoPropriedades`: grid de 2 colunas (rótulo 140px em legenda, valor em corpo), linhas 32px, sem bordas.
- `RegistroForm`: linha única ≥ `md`; empilhado abaixo. Ao chegar com `#registrar`, rolar até a seção e focar o campo Valor. Após salvar: limpa valor/observação, mantém data, `Aviso` "Progresso registrado." e foco volta ao Valor. Edição de registro: o formulário muda o título para "Editar registro de {dd/mm/aaaa}" e mostra "Salvar" + "Cancelar".
- Histórico: lista (não tabela) com divisórias; data tabular, valor `+{formatarValor}` em 600, observação em `--zn-text-2` (quebra de linha no celular). `MenuAcoes` por linha: "Editar", "Excluir" (confirmação "Excluir o registro de {data}?" com botão "Excluir registro").
- Meta atingida (`percentual >= 100` e ATIVA): barra em `--zn-success` e linha de legenda "Alvo atingido. Você pode concluir a meta." + botão secundário "Concluir meta". Sem celebração.
- Vazio do histórico: "Nenhum registro ainda. Registre o primeiro acima."
- Erro 404: `Vazio` "Meta não encontrada." + link "Voltar para metas".
- Carregando: skeleton do título, 4 linhas de propriedades e o card de progresso.

### 4.5 Relatórios (`/relatorios`) — `GET /relatorios?dias=7|30|90`

```
Relatórios
De 01/11/2026 a 30/11/2026          [7 dias] [30 dias] [90 dias]

┌──────────────────────────┬──────────────────────────┐  FaixaKpi
│ Registros no período      │ Dias com registro         │
│ 31                        │ 18 de 30                  │
│ ↑ 24% acima do anterior   │ ↓ 10% abaixo do anterior  │
└──────────────────────────┴──────────────────────────┘

┌ Registros ao longo do tempo ───────────────────────┐
│ ▁▃▅▂▇▁▁▄▆ …                       (GraficoBarras)   │
└────────────────────────────────────────────────────┘

Por meta
┌ Correr 50 km ──────────┐ ┌ Ler 12 livros ─────────┐
│ 42 km                   │ │ 3 livros               │
│ ↑ 12% acima do anterior │ │ sem dados no anterior  │
│ ▁▃▅▂▇▁ …                │ │ ▁▁▃▁ …                 │
└─────────────────────────┘ └────────────────────────┘
```

- Mapeamento: subtítulo ← `inicio`, `fim`; KPI ← `registros.atual/anterior`, `diasComRegistro.atual/anterior`, `dias`; gráfico ← `serieRegistros[]` (`inicio, fim, valor`); por meta ← `metas[]` (`id, nome, unidade, status, total, totalAnterior, serie`).
- Período: `FiltroSegmentado` "7 dias" / "30 dias" / "90 dias" (padrão 30). Em 90 dias cada barra é uma semana (o back já agrupa).
- `Variacao` (componente): ícone seta ↑/↓ ou "=" + texto da função `comparar` atual. Cor: `--zn-success` para acima, `--zn-text-2` para abaixo e igual (queda não é erro, não usar vermelho). O texto sempre carrega o significado.
- Meta com `status` ≠ ATIVA aparece com `PilulaStatus` ao lado do nome.
- Vazio (`registros.atual === 0 && registros.anterior === 0`): "Ainda não há registros nestes {dias} dias." + "Ir para metas". Carregando: skeleton da faixa + bloco de 160px.

## 5. Biblioteca de componentes

Em `frontend/src/components/`. **Reaproveitar** = manter a API atual e só mudar o visual.

| Componente | Props | Variantes / notas |
|---|---|---|
| `LayoutApp` (novo) | — (usa `<Outlet/>`) | Monta `BarraLateral` fixa (≥lg), `BarraTopoMovel` + Offcanvas (<lg), `PaletaComandos`, link "Pular para o conteúdo". Substitui `Cabecalho` (apagar após migrar). |
| `BarraLateral` (novo) | `aoNavegar?: () => void` | Usada no desktop e dentro do Offcanvas. Carrega metas ativas com `useDados`. |
| `ItemNav` (novo) | `para, icone, texto, end?` | Envolve `NavLink`; estados normal/hover/ativo (§3.1). |
| `PaletaComandos` (novo) | `aberta, aoFechar` | `Modal` com input "Buscar páginas e metas…" e lista filtrada (case/acento-insensível via `normalize('NFD')`): páginas fixas, "Nova meta", metas de `GET /metas` (todas, com status). ↑/↓ movem, Enter abre, Esc fecha. `role="combobox"` + `listbox`/`option`, `aria-activedescendant`. Vazio: "Nada encontrado para “{termo}”." Atalho global Ctrl/⌘+K registrado no `LayoutApp`. |
| `CabecalhoPagina` (novo) | `titulo, subtitulo?, trilha?: {texto, para?}[], acoes?: ReactNode` | §3.3. Único `<h1>` da página. |
| `Icone` (novo) | `nome, tamanho?=16, rotulo?` | SVG inline próprio, `viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-width=1.75`, `fill="none"`, traço arredondado. `aria-hidden` se sem `rotulo`. Nomes: `visao-geral` (4 quadrados), `metas` (círculos concêntricos), `relatorios` (3 barras), `mais`, `buscar`, `menu`, `fechar`, `sair`, `opcoes` (3 pontos), `seta-cima`, `seta-baixo`, `igual`, `check`, `olho`, `olho-fechado`, `alerta`. Desenhar com formas simples (linhas, círculos, retângulos); não copiar de pacotes. |
| `FaixaKpi` (novo; absorve `CartaoNumero`) | `itens: {rotulo, valor, detalhe?}[]` | Um card, itens separados por borda vertical (≥lg) / grade 2×2 (<lg). `CartaoNumero` continua para cards isolados (relatórios por meta). |
| `BarraProgresso` (reaproveita `ProgressoMeta`) | `meta`, `variante?: 'compacta' \| 'destaque'` | `compacta`: barra 6px + legenda "30 de 50 km · 60%". `destaque`: KPI `progresso` + "de {valorAlvo} · {percentual}%" e barra 8px. `role="progressbar"` com `aria-valuenow/min/max` e `aria-valuetext` igual ao texto. |
| `LinhaMeta` (novo; substitui `MetaCard`) | `meta, variante: 'compacta' \| 'completa', aoMudarStatus?, aoEditar?, aoExcluir?` | §4.2 e §4.3. Toda a linha não é clicável (só o nome é link), para não aninhar botões em link. |
| `PilulaStatus` (extrai de `MetaCard`) | `status` | ATIVA: texto `--zn-accent`, fundo `--zn-accent-suave`; CONCLUIDA: `--zn-success`/`--zn-success-suave`; ARQUIVADA: `--zn-text-2`/`--zn-hover`. Texto sempre ("Ativa", "Concluída", "Arquivada"). |
| `MenuAcoes` (novo) | `rotulo, itens: {texto, aoClicar, perigo?}[]` | `Dropdown` react-bootstrap, toggle ícone `opcoes` 32×32, menu em `--zn-bg-3`. |
| `FiltroSegmentado` (novo) | `opcoes: {valor, rotulo}[], valor, aoMudar, rotulo` | Grupo com borda `--zn-border`, opção ativa fundo `--zn-bg-3` + texto `--zn-text`; `role="group"` + `aria-label`, botões `aria-pressed`. |
| `BlocoPropriedades` (novo) | `itens: {rotulo, valor: ReactNode}[]` | `<dl>` em grid. |
| `MetaForm` (reaproveita) | igual | Agora dentro de `ModalFormulario`. |
| `RegistroForm` (reaproveita) | + `refValor?` para foco | Linha única ≥md. |
| `ModalFormulario` (novo) | `titulo, aberto, aoFechar, children` | `Modal` com `fullscreen="sm-down"`, fundo `--zn-bg-2`, backdrop `--zn-overlay`, foco no 1º campo. |
| `ConfirmarAcao` (novo; substitui `window.confirm`) | `aberto, titulo, texto, rotuloConfirmar, aoConfirmar, aoCancelar` | Botão confirmar em `--zn-danger-forte` com texto branco; foco inicial no "Cancelar". Mostra erro da API dentro do modal. |
| `Aviso` (novo) | `mensagem` + hook `useAviso()` | `Toast` do react-bootstrap, canto inferior direito (centro no celular), 4 s, `role="status"`. Só confirmações curtas; erros ficam na tela. |
| `Alerta` (estiliza `Alert`) | `variant` | Fundo `--zn-*-suave`, borda esquerda 3px na cor semântica, texto `--zn-text`, ícone `alerta`. |
| `Esqueleto` (novo; usado por `Carregando`) | `linhas?=3, altura?` | Blocos `--zn-bg-3`, raio sm, animação de opacidade 1.2s; `prefers-reduced-motion` → sem animação. Container com `role="status"` e texto visualmente oculto "Carregando…". |
| `Estados` (`Carregando`, `ErroCarregamento`, `Vazio`) | iguais | `Vazio` sem card: borda tracejada `--zn-border`, padding `--zn-space-6`, texto `--zn-text-2`. |
| `GraficoBarras` (reaproveita) | iguais | Altura 140px; barras `--zn-accent`, hover/foco da coluna `--zn-hover`; continua isolado. |
| `Variacao` (novo) | `atual, anterior` | Usa `comparar` (mover para `services/formatos.ts`). |
| `PrimeirosPassos` (novo) | — | §4.2. |
| `useDados`, `useEnvio` | iguais | Sem mudança. |

## 6. Acessibilidade

- **Contraste do botão primário:** branco sobre `--zn-accent` ≈ 3,7:1 (falha AA para texto normal). Solução: `.btn-primary` passa a usar fundo `--zn-accent-forte` (≈ 4,9:1) e hover `--zn-accent-forte-hover` (≈ 5,6:1; o BRAND sugere hover "mais claro", mas isso derrubaria o contraste — ajuste em item marcado como *proposto*). `--zn-accent` puro continua para links, ícone ativo, barras e foco (≈ 5:1 sobre `--zn-bg`, ok). Mesma lógica para o botão destrutivo: `--zn-danger-forte` (branco sobre `--zn-danger` ≈ 3,8:1).
- Outros pares conferidos: `--zn-text-2` sobre `--zn-bg-2` ≈ 6,8:1; `--zn-danger` como texto sobre `--zn-bg-2` ≈ 4,6:1. Conferir `--zn-text-2` sobre `--zn-bg-3` e sobre `--zn-selecionado` na implementação (meta ≥ 4,5:1).
- **Foco visível:** regra global `:focus-visible { outline: none; box-shadow: var(--zn-anel-foco); }` em botões, links, inputs, itens de menu e colunas do gráfico. Nunca remover sem substituto.
- **Teclado:** link "Pular para o conteúdo" (primeiro elemento, visível ao focar) → `#conteudo`. Ctrl/⌘+K abre a paleta de qualquer tela logada; Esc fecha modal/offcanvas/menu e devolve o foco ao botão que abriu (padrão do react-bootstrap). Ordem de tabulação: sidebar → cabeçalho da página → conteúdo.
- **Semântica:** `<nav aria-label="Principal">` na sidebar; um `<h1>` por página; `aria-current="page"` no item ativo; ações de linha com nome acessível que inclui a meta ("Registrar progresso em Correr 50 km", visualmente "Registrar").
- **Formulários:** label sempre visível; erro ligado ao campo por `aria-describedby` e `aria-invalid`; após erro de envio, foco vai para o `Alerta` (`tabIndex={-1}`).
- **Não só cor:** status com texto na pílula; variação com seta + texto; meta atingida com frase.
- **Toque:** alvos ≥ 44×44px abaixo de `lg` (itens de menu, ⋯, filtros). Inputs 16px no celular.
- **Movimento:** transições ≤ `--zn-transicao`; tudo desligado em `prefers-reduced-motion: reduce`.

## 7. Fora de escopo e pendências

- **Figma Make inacessível** (só "Figma" retornado; conector não autenticado). Conferir quando houver export.
- **Nome do usuário na interface:** o `POST /login` já devolve `usuario.nome`, mas o front descarta e não há `GET` de perfil; após recarregar a página o nome se perderia. Por isso a sidebar **não** mostra nome nem saudação. Decisão para o Jp: guardar `nome` junto do token (mais um dado pessoal no localStorage) ou criar `GET /usuarios/me`.
- **Plano (RF-007):** nenhuma rota expõe o plano nem o limite; só a mensagem 403 é exibida. Tela "Meu plano" fica para quando o Passo 6 tiver rota.
- **Confirmação de e-mail:** `GET /usuarios/confirmar-email` existe, mas não há tela; fora deste redesign.
- Paginação do histórico (back limita a 200), modo claro, sidebar recolhível, atalhos além de Ctrl+K, reordenar metas, landing pública e logo (arquivos da Sprint 1 fora do repositório).
- Medir RNF-001 (dashboard < 2 s) e RNF-003 (cadastro + 1ª meta ≤ 3 min) depois da implementação: o fluxo Cadastro → `/metas?nova=1` → modal já aberto foi desenhado para isso.
- Nenhuma dependência nova: tudo com react-bootstrap (`Offcanvas`, `Modal`, `Dropdown`, `Toast`) e CSS/SVG próprios.
