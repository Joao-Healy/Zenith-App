# FIGMA-DELTA — o que mudar para ficar fiel ao Figma Make

Compara o protótipo **Figma Make "ZENITH-UI-Design"** (`App.tsx`, fora do repositório: `git show acd8b77:docs/redesign/figma-make/App.tsx`; + imagens `image.png`, `image-1.png`, `image-2.png`, `1000033655.png`) com o que está implementado em `frontend/src` na branch `feature/redesign-front` (commits `c423677`..`414f4c9`). O Figma é o guia visual oficial. Quando ele conflita com CLAUDE.md/BRAND.md (rota real, sem mock, sem gamificação, paleta, stack), **vence o projeto** e o conflito vai para a §4.

Fontes no Figma:
- `App.tsx`: **versão atual**. Inter em tudo, paleta oficial + `purple`/`cyan`, Tailwind inline, dados fixos.
- `image.png` = `1000033655.png`: prancha do logo (ícone do app, logo de desktop "ZENITH / REACH YOUR PEAK", telas de abertura).
- `image-1.png`: ícone do app (marca preta sobre um quadrado branco arredondado).
- `image-2.png`: **versão 1 antiga** do dashboard, com XP, "Conquistas", "Nível 4", fogo de streak, 👋, anéis coloridos e fonte tipo Outfit/DM Mono. É só a referência histórica (ver §4).

Legenda de prioridade: **P1** = identidade e estrutura (fazer primeiro) · **P2** = telas · **P3** = acabamento.

---

## 1. Tokens e base (P1) — `styles/tokens.css`, `styles/app.css`

| # | Figma | Hoje | Mudança |
|---|---|---|---|
| 1.1 | Cards `rounded-2xl` = 16px | `--zn-radius-md` 10px | Novo token `--zn-radius-xl: 16px` para `.card`, KPI, vazio e modal. Botões e chips: `rounded-lg` = 8px → novo `--zn-radius-botao: 8px`. Inputs: `rounded-xl` = 12px → usar `--zn-radius-lg` (14px, já existe) ou um novo `--zn-radius-campo: 12px`. |
| 1.2 | Sidebar `w-[232px]` | `--zn-sidebar-largura: 248px` | `232px`. |
| 1.3 | Conteúdo `max-w-[1280px]`, `px-6 lg:px-8 py-5` | 1040px, `px-lg-5 py-lg-5` | `--zn-conteudo-max: 1280px`; `main` com `px-4 px-lg-4` (24px) / 32px a partir de `lg` (classe `.conteudo` com `padding: 20px var(--zn-space-6)`). `--zn-leitura-max` continua 720px no detalhe da meta. |
| 1.4 | Corpo majoritário 13px; rótulos 11–12px; h1 de página 22px/700; h1 do dashboard 18px/700; KPI 28px/700; % de card 22px/700 | Corpo 15px, h1 30px, KPI 36px/600 | `--zn-fs-base: 0.875rem` (14px; 13px fica abaixo do BRAND, ver §4.6); `--zn-fs-xl: 1.375rem` (22px) e remover o `clamp` do h1; `--zn-fs-kpi: 1.75rem` (28px) com peso 700; novo `--zn-fs-destaque: 1.375rem` para o % dos cards. Atualizar a tabela §4 do BRAND (tamanhos são "propostos"). |
| 1.5 | Transições `duration-100`; barra de progresso `transition-all duration-500` | `--zn-transicao: 120ms` | `--zn-transicao: 100ms ease-out`; nova `--zn-transicao-dado: 500ms ease-out` só para a largura da barra (`.barra > span { transition: width … }`). O `prefers-reduced-motion` já zera as duas. |
| 1.6 | Barras não atuais do gráfico em `accent` com transparência | Todas em accent | Novo `--zn-accent-fraco: color-mix(in srgb, var(--zn-accent) 60%, var(--zn-bg-2))` (ver §3.5 e a nota de contraste em §4.8). |
| 1.7 | Hover do primário `#3D6AE8` (accent escurecido) | `--zn-accent-forte-hover` | Já equivale. Nada a fazer: **não** voltar ao fundo `--zn-accent` puro (§4.7). |
| 1.8 | Ícones 15px, `viewBox 0 0 16 16`, traço 1.4 | 16px, `viewBox 24`, traço 1.75 | Em `Icone.tsx`, trocar os desenhos pelos do Figma (`dashboard`, `goals`, `analytics`, `plus`, `check`, `search`, `chevronLeft/Right`, `edit`, `trash`): viewBox 16, traço 1.4, tamanho padrão 15. **Relatórios passa a usar o ícone de linha (`analytics`)**, não mais as 3 barras. Os ícones que o Figma não tem (`menu`, `fechar`, `sair`, `opcoes`, `olho`, `alerta`) seguem o mesmo traço. |

## 2. Logo (P1) — novo `components/Logo.tsx`

O Figma traz o logo real em SVG (montanha de 3 picos com estrela de 4 pontas, `ZenithMark`), fiel à prancha `image.png`. Ele **passa a ser o logo do app** e resolve a divergência "logo não está no repositório" do CLAUDE.md.

- `MarcaZenith({ tamanho = 32 })`: copiar os 7 `path` de `ZenithMark` (viewBox 100) trocando `color` por `currentColor` (fill da estrela, stroke das encostas). Nenhum hex: a cor vem do CSS (`color: var(--zn-text)`). `aria-hidden`.
- `LogoLateral`: marca 28px + "ZENITH" 12px/700, `letter-spacing: 0.25em`, gap 10px. Fica no topo da sidebar e na barra do celular. É um `Link` para `/` com `aria-label="Zenith, ir para a visão geral"`.
- `LogoCompleto({ comSlogan })`: marca 64px empilhada + "ZENITH" 20px/700 com `0.3em`, gap 12px. Slogan "ALCANCE O SEU ÁPICE" 8.5px com opacidade 45% → ver §4.10. Usado nas telas de autenticação.
- `public/favicon.svg`: hoje é o padrão do Vite. Trocar pela marca. Um SVG de favicon não lê `var()`, então precisa de uma cor fixa: `#F5F7FA` sobre `#0F1115`, iguais aos tokens. **Decisão do Jp**: é a única exceção à regra "sem hex solto", e fica num asset, não num componente.
- Ícone do app (`image-1.png`: marca preta num quadrado branco) fica para quando houver PWA/app (fora do escopo).
- Atualizar CLAUDE.md ("Divergências conhecidas") e BRAND §8: o logo oficial passa a ser o SVG de `Logo.tsx`, sem `filter: invert`.

## 3. Mudanças por área

### 3.1 Sidebar e navegação (P1) — `BarraLateral.tsx`, `LayoutApp.tsx`, `app.css`

| Figma | Hoje | Mudança |
|---|---|---|
| Topo da sidebar com 56px de altura, `px-5`, borda inferior, `ZenithSidebarLogo` | Texto "Zenith" 16px | `LogoLateral` num bloco de 56px com `border-bottom`. |
| Nav `px-3 py-4`, itens `gap-3 px-3 py-2 rounded-xl`, 13px; inativo 400 `text-2`; hover `border` 44% + `text`; **ativo: fundo accent ~8%, texto e ícone accent, peso 500** | Item 32px, raio 6, 13px/500, ativo com texto branco e só o ícone azul | Padding 8px 12px, gap 12px, raio 12px (`--zn-radius-lg`), peso 400 → 500 no ativo. No ativo, texto **e** ícone em `--zn-accent-texto` (o accent puro sobre `--zn-selecionado` fica perto de 4,3:1; o `-texto` passa de 4,5:1). Hover: `color-mix(in srgb, var(--zn-border) 44%, transparent)` → novo token `--zn-hover-borda`. |
| Dois grupos: principais; e depois de um `border-t` com `pt-4 mt-2`, "Análises" e "Configurações" | Visão geral, Metas, Relatórios numa lista só | Grupo 1: **Visão geral, Metas**. Divisória. Grupo 2: **Relatórios**. |
| Sem busca nem lista de metas na sidebar | Botão "Buscar… Ctrl K" + seção "Metas ativas" + "Nova meta" | **Remover** a seção "Metas ativas" e o "+ Nova meta" da sidebar (a visão geral já lista as metas ativas; com isso `MetasAtivas`, `useAviso().alteracoes` e o recarregamento por `pathname` saem da sidebar). **Mover** a busca para a barra superior (3.2). O atalho Ctrl/⌘+K continua. |
| Rodapé `px-3 py-3 border-t`: avatar 28px com iniciais em accent, nome 13px/500, "Plano gratuito" 11px | Botão "Sair" | Rodapé com o mesmo bloco e o botão "Sair" no estilo do item. Avatar e nome dependem de decisão (§4.3). |
| **Celular: barra inferior fixa** de 56px, `bg-2`, borda superior, até 5 itens (ícone + rótulo) e ativo em accent | Hambúrguer + Offcanvas | Trocar o Offcanvas por `NavInferior` (`d-lg-none`, `position: fixed; bottom: 0`) com 3 itens: Visão geral, Metas, Relatórios. Rótulo 12px (o 9px do Figma é pequeno demais, §4.6). Alvo ≥ 44px e `padding-bottom: env(safe-area-inset-bottom)`. `main` ganha `padding-bottom: 80px` abaixo de `lg`. Remover o Offcanvas e o efeito de `matchMedia` do `LayoutApp`. "Sair" vai para a barra superior do celular (botão ícone `sair` com `aria-label="Sair"`). |

### 3.2 Barra superior e cabeçalho de página (P1) — `LayoutApp.tsx`, `CabecalhoPagina.tsx`

- **Nova barra superior em todas as larguras**, como no Figma: `sticky top-0`, 56px, fundo `--zn-bg`, `border-bottom`, `px-4 px-lg-4`.
  - Desktop: à esquerda, o nome da seção (14px/600, `--zn-text-2`: "Visão geral", "Metas", "Relatórios"). À direita: botão ícone de busca (abre a paleta, `aria-label="Buscar páginas e metas (Ctrl K)"`) e o primário pequeno **"+ Nova meta"** → `/metas?nova=1`. O Figma escreve "New"; o texto fica em português.
  - Celular: `LogoLateral` à esquerda; busca, "Sair" e "+" (só ícone, `aria-label="Nova meta"`) à direita.
  - Com isso, tirar o botão "Nova meta" das ações do cabeçalho da Visão geral e da página Metas, que ficaria duplicado.
- `CabecalhoPagina` (`PageHeader` do Figma): h1 22px/700, subtítulo 14px `--zn-text-2` `mt-1`, ação alinhada ao topo à direita, `mb-8` (32px, já é `--zn-space-6`). Sem mudança de estrutura, só de escala (1.4).
- **Trilha → link de voltar**: no detalhe da meta, trocar a trilha "Metas / nome" pelo padrão do detalhe de projeto do Figma, um botão-link `‹ Metas` (ícone `chevronLeft`, 13px, `--zn-text-2`, hover `--zn-text`, `mb-6`). `CabecalhoPagina` ganha `voltar?: { texto, para }` no lugar de `trilha`.

### 3.3 Visão geral (P2) — `pages/Dashboard.tsx`

Layout do Figma: `space-y-4` (16px entre blocos), não `g-5` (48px).

1. **Saudação** (h1 18px/700): "Bom dia" / "Boa tarde" / "Boa noite" pela hora do navegador. **Sem nome** (§4.3). Subtítulo 13px: `{hojePorExtenso()} · {N} metas ativas` (`metas.ativas`, com `plural`). À direita (≥ `sm`), uma pílula neutra com ponto: "{diasSeguidos} dias seguidos" (`--zn-text-2` com borda `--zn-border`, não verde; §4.2). Só aparece se `diasSeguidos > 0`.
2. **Faixa de KPIs** (só quando há dados): o Figma usa cards separados e compactos (`grid-cols-3 gap-3`, `p-3.5`, valor 22px/700 à esquerda, rótulo e detalhe à direita). Trocar o `FaixaKpi` de um card só por 4 `CartaoNumero` compactos em `Row g-3` (`xs={6} lg={3}`): Metas ativas (`metas.ativas`, detalhe "{concluidas} concluídas"), Registros em 7 dias, Registros em 30 dias, Dias seguidos. Rótulo e detalhe em 12px (não 10px). Valor sempre em `--zn-text`.
3. **Card "Nesta semana"** (o `MiniWeekBars` do Figma). Adotado com dado real: `GET /relatorios?dias=7` já devolve `serieRegistros` (7 barras diárias). Barra de hoje em `--zn-accent`, demais em `--zn-accent-fraco`, inicial do dia embaixo (12px). Topo: rótulo "Nesta semana" + variação (`comparar(registros.atual, registros.anterior)`, curta: "+18%"). Linhas "Registros" (`registros.atual`) e "Dias com registro" (`diasComRegistro.atual` de 7). Fica num componente isolado `MiniSemana`, mesma regra do `GraficoBarras`. É uma 2ª requisição na página: medir junto do RNF-001.
4. **Grade principal** `1fr | 272px` a partir de `xl`, empilhada abaixo disso (`Col xl` + coluna `.coluna-lateral { flex: 0 0 272px }`):
   - Esquerda, card **"Metas ativas"** (`p-4`). Cabeçalho: rótulo de seção + link "Ver todas →" (`--zn-text-2`, hover `--zn-accent`) → `/metas`. Linhas (`space-y-3`): nome 13px/500 truncado; abaixo, 11→12px "`{progresso} / {valorAlvo} {unidade}` · Prazo: {dd/mm/aaaa}"; à direita, pílula de categoria neutra + `{percentual}%` 13px/700; barra de 3px embaixo. Dados: `evolucao[]`. A barra fica em accent, verde só com ≥ 100% (§4.2). O Figma mostra 3 metas (`slice(0,3)`); mostrar até 5 (limite do plano gratuito) e o resto via "Ver todas". O botão "Registrar" sai da linha, porque o Figma não o tem no dashboard; o nome continua sendo link.
   - Direita, card **"Atividade recente"** (`p-4`, `flex-1`). Itens com `border-b` (último sem): título 12→13px/500 "+{valor} {unidade} registrado", sub "{metaNome}" (link) e data relativa ("Hoje", "Ontem", "há N dias", calculada de `data`; nova função `formatarDiaRelativo` em `services/formatos.ts`). O selo de 3 letras ("COR") do Figma vira o ícone `goals` dentro de um quadrado 32×24 `--zn-accent-suave`. Dados: `recentes[]`. Rodapé "Ver relatórios →".
5. **Estado vazio** (primeiro acesso) igual ao Figma, em vez de `PrimeirosPassos`: h1 "Boas-vindas ao Zenith", subtítulo "Crie sua primeira meta para começar." (o "metas, hábitos e prioridades" do Figma não existe aqui). KPIs e "Nesta semana" ficam ocultos. Card "Metas ativas" com `EmptyState` (ver 3.7): "Nenhuma meta ativa" / "Defina metas e acompanhe o progresso aqui." / "+ Criar meta". Card "Atividade recente": "Nenhuma atividade ainda." centralizado, 13px `--zn-text-2`. Apagar `PrimeirosPassos.tsx`.
6. Carregando: esqueletos com a forma nova (4 blocos de 72px + card de 160px + 2 colunas).

### 3.4 Metas (P2) — `pages/Metas.tsx`, `LinhaMeta.tsx` → `CartaoMeta.tsx`

- Cabeçalho: "Metas"; subtítulo "{n} ativas · {m} concluídas" quando há metas, senão "Defina e acompanhe seus objetivos de longo prazo". Para ter as contagens, carregar `GET /metas` **sem filtro** uma vez e filtrar no cliente, como o Figma faz (também elimina o recarregamento ao trocar de filtro).
- **Filtro em chips** (`GhostButton`), não segmentado: botões separados com `gap-1.5`, `px-3 py-1.5`, raio 8px, 12px/500, borda `--zn-border`, texto `--zn-text-2`; hover com fundo `--zn-hover-borda` e texto `--zn-text`; ativo com fundo `--zn-accent-suave`, borda `color-mix(accent 25%)` (novo `--zn-accent-borda`) e texto `--zn-accent-texto`. Ordem do Figma: **Todas, Ativas, Concluídas**, e depois Arquivadas (status que só o nosso back tem). Padrão do Figma: **Todas**. `aria-pressed` continua. `mb-6`.
- **Grade de cards em 2 colunas** (`Row g-3`, `lg={6}`), não lista em linhas. Por card (`p-5`, raio 16px):
  - Topo: pílula de categoria + pílula "Concluída" (só quando concluída) ou "Arquivada". Nome 14px/600 abaixo. À direita, `{percentual}%` 22px/700, em `--zn-success` se concluída, senão `--zn-text`.
  - Barra de 4px (`mb-3`).
  - Linha: "`{progresso} / {valorAlvo} {unidade}`" 12px tabular · à direita "Prazo: {dd/mm/aaaa}" (omitido se null).
  - Rodapé com `border-t mt-4 pt-3`: botão fantasma "Registrar progresso" → `/metas/:id#registrar` e botão fantasma só com ícone `edit` (`aria-label="Editar {nome}"`) → abre o modal. O `MenuAcoes` (⋯) com Concluir/Arquivar/Reativar/Excluir **continua** ao lado: o Figma só tem "editar", mas essas ações existem e são necessárias.
  - O card inteiro **não** é clicável (o Figma tem `cursor-pointer`): só o nome é link, para não aninhar botões em link.
- Vazio (sem nenhuma meta): `EmptyState` "Nenhuma meta ainda" / "As metas direcionam suas ações diárias. Defina uma meta e comece a avançar." / "+ Criar sua primeira meta". Filtro sem itens: "Nenhuma meta neste filtro." sem ação.
- O modal de formulário (`MetaForm`) não existe no Figma: manter, aplicando o estilo de input do Figma (3.6).

### 3.5 Relatórios (≈ "Análises" do Figma) (P2) — `pages/Relatorios.tsx`, `GraficoBarras.tsx`

- Período: o seletor do Figma é um grupo com `p-1`, fundo `--zn-bg-2`, borda e raio 12px; opções `px-2.5 py-1`, raio 8px, 11→12px/500; ativa com fundo `--zn-border` e texto `--zn-text`. Restilizar o `FiltroSegmentado` assim (só no uso de período). Rótulos continuam "7 dias / 30 dias / 90 dias" (o back só aceita esses).
- KPIs: `StatCard` em cards separados (`Row g-3 mb-6`, `xs={6} lg={3}`): rótulo 12px/500, valor 28px/700, sub 12px. Dados: "Registros no período" (`registros.atual`, sub `comparar(...)`), "Dias com registro" (`diasComRegistro.atual` de `dias`, sub `comparar(...)`), "Metas com registro" (`metas.length`, sub "no período"). Para um 4º card não há dado; deixar 3 em `lg={4}`.
- Card do gráfico geral (`p-6`), como "Consistência semanal": rótulo de seção "Registros ao longo do tempo", número grande 22px/700 com a variação percentual (`--zn-success` se positiva, `--zn-text-2` se negativa, sempre com seta e texto; §4.2) e "vs. período anterior" 12px. Em `GraficoBarras`: `gap` 8px (≤ 30 barras) / 2px (> 30); topo das barras com raio 8px; **barra mais recente em `--zn-accent`, demais em `--zn-accent-fraco`**; valor aparece acima da barra no hover/foco (o `figcaption` atual pode continuar como leitura acessível); rótulos do eixo 12px.
- "Por meta": manter os cards por meta (dado real: `total`, `totalAnterior`, `serie`), restilizados como o card "Progresso das metas" do Figma: `p-6`, rótulo de seção, nome 13px/500, total 22px/700, variação 12px e mini-gráfico. O Figma mostra % do alvo nessa lista, mas o relatório não traz `valorAlvo`: não inventar.
- Vazio: `EmptyState` com ícone `analytics`, "Nenhum dado ainda" / "Os relatórios aparecem quando houver registros no período." / "Ir para metas".

### 3.6 Autenticação (P2) — `TelaAutenticacao.tsx`, `Login.tsx`, `Cadastro.tsx`, `EsqueciSenha.tsx`, `RedefinirSenha.tsx`, `CampoSenha.tsx`

Só o Cadastro está no Figma. Login, Esqueci e Redefinir **herdam o mesmo molde**.

- **Painel esquerdo**: largura fixa 400px (não 44%), `p-12`, `justify-between` em 3 blocos:
  1. `LogoCompleto`, centralizado no bloco como no Figma.
  2. Título 30px/700 **"Seu sistema de evolução pessoal."** + parágrafo 14px `--zn-text-2`: "Metas, registros e relatórios reunidos num espaço preciso, feito para a evolução de longo prazo." (o texto do Figma cita hábitos, projetos e conhecimento, que não existem). Lista com caixinha de check 16px (fundo `--zn-success-suave`, borda `color-mix(success 25%)`, ícone em `--zn-success`), 13px `--zn-text-2`: "Metas e registros de progresso num só lugar" · "Consistência e evolução calculadas a partir dos seus registros" · "Relatórios por período, comparados ao anterior" · "Seus dados são só seus" (este último mantido do BRAND: privacidade como argumento).
  3. Rodapé 11→12px: "© 2026 Zenith" em `--zn-text-2` (sem os 50% de opacidade do Figma, §4.8).
- **Coluna do formulário**: `max-width: 380px`, `px-6 py-12`. No celular, `LogoCompleto` centralizado com `mb-10`.
  - Título (h1) 22px/700 + subtítulo 14px `--zn-text-2` `mb-8`. Cadastro: "Crie sua conta" / "Plano gratuito · Sem cartão" (§4.9). Login: "Entrar" / "Acesse sua conta." Esqueci: "Redefinir senha" / texto atual. Redefinir: "Nova senha" / "Mínimo de 8 caracteres."
  - **Rótulo** acima do campo em 12px/500 `--zn-text-2` `mb-1.5` (`.form-label` do auth).
  - **Input**: raio 12px, `padding: 10px 14px`, fundo `--zn-bg-2`, borda `--zn-border`; foco com borda accent + `--zn-anel-foco`; erro com borda `--zn-danger` e texto 12px abaixo. Fonte 16px no celular (iOS), 14px a partir de `lg`.
  - Rótulos e placeholders do Cadastro: "Nome completo" / "Seu nome"; "E-mail" / "voce@email.com" (o "Endereço de e-mail" do Figma é longo; tom direto); "Senha" / "Mín. de 8 caracteres".
  - Resumo de erros acima do botão quando há erros de campo: caixa `--zn-danger-suave` com borda `color-mix(danger 19%)`, ícone `alerta`, 12px: "Corrija os campos acima para continuar." Recebe o foco (já é o padrão do `Alerta`).
  - **Botão** largura total, `padding: 11px`, raio 12px, 14px/600, fundo `--zn-accent-forte`. Enviando: "Criando conta…" / "Entrando…". O estado verde "Conta criada — entrando..." não é adotado (§4.8).
  - Rodapé centralizado 13px: Cadastro "Já tem uma conta? **Entrar**"; Login "Ainda não tem conta? **Criar conta**". "Esqueci minha senha" vai à direita, acima do campo de senha do Login (12px link). Link em accent 500, hover com opacidade 0.8.

### 3.7 Componentes compartilhados (P2/P3)

| Figma | Mudança no código |
|---|---|
| `Card` `rounded-2xl` | `.card` com `--zn-radius-xl` e padding por uso (`p-4` dashboard, `p-5` metas, `p-6` relatórios: utilitários do Bootstrap). |
| `EmptyState`: quadrado de 48px com borda e raio 16 contendo o ícone, título 15px/600, descrição 13px `max-w-xs`, ação primária pequena com "+", `py-16` | Reescrever `Vazio` para `{ icone, titulo, descricao?, children }`, centralizado, **sem** a borda tracejada. |
| `SectionLabel` 11px/600 caixa alta `tracking-widest` | Novo `RotuloSecao` usado nos títulos de card. Caixa alta depende de decisão (§4.5); até lá, 12px/600 sem caixa alta. Semântica: continua `<h2>`/`<h3>` com essa classe. |
| `CategoryPill` raio 6, 10px/500, `px-2 py-0.5`, fundo com a cor da categoria a 9% | `PilulaCategoria` (nova) **neutra**: fundo `--zn-hover-borda`, texto `--zn-text-2`, 12px/500, raio `--zn-radius-sm`. `PilulaStatus` passa a raio 6 (não 999) e só aparece para Concluída/Arquivada (o Figma não marca "Ativa"). |
| `LinearProgress` 2–4px, `rounded-full`, transição 500ms | `.barra` com altura por variante: 3px (dashboard), 4px (cards de meta), 6px (destaque no detalhe); transição de largura (1.5). |
| `PrimaryButton` raio 8, `8px 16px` 13px/500 (pequeno: `6px 14px` 12px), ícone "+" com gap 8 | `.btn` com `--bs-btn-border-radius: var(--zn-radius-botao)`, `.btn-sm` 12px. Botões de criar levam `<Icone nome="mais" />`. |
| `GhostButton` | Novo `.btn-fantasma` (CSS sobre `.btn`): transparente, borda `--zn-border`, 12px/500 `--zn-text-2`; hover com `--zn-hover-borda` e texto; ativo com `--zn-accent-suave`/`--zn-accent-borda`/`--zn-accent-texto`. Serve aos chips de filtro e às ações dos cards. |
| Microinterações: hover só de cor (100ms); "Ver todas →" vai de `text-2` para accent; o secundário do auth ganha borda accent 31% no hover; valor da barra aparece no hover | Aplicar via CSS (sem JS de `onMouseEnter` como no protótipo). |

### 3.8 Detalhe da meta (P3) — `pages/MetaDetalhe.tsx`

O Figma não tem esta tela. Aplicar os padrões dele: link "‹ Metas" (3.2), cards com raio 16, percentual grande 28px/700 ao lado do valor (como em `ProjectsTab`), barra de 6px, histórico em card `p-4` com linhas `border-b`, input do registro no estilo da 3.6. Opcional: um **anel de progresso** (SVG, 2 círculos, `stroke-dashoffset`, como o `HabitRing`) só no destaque desta tela, em accent (verde com ≥ 100%), sempre com o número dentro e `role="img"` + `aria-label`. É visualização neutra, sem check de "feito hoje".

## 4. Não adotado (o projeto vence o Figma)

1. **Telas sem rota no back**: Hábitos, Base de conhecimento, Projetos, Calendário, Configurações. Não entram nem no nav. Saem junto os cards "Prioridades de hoje", "Hábitos" (anéis), "Desempenho", "Insights", "Aderência aos hábitos", "Fatores de desempenho", "Previsões e riscos" e o botão "Continuar com o Google". Nada disso tem dado ou rota, e insights/correlações/previsões seriam texto inventado (sem mock).
2. **Cores de categoria e semânticas como decoração**: o Figma pinta metas por categoria (Saúde verde, Trabalho amarelo, Finanças `purple`, hábito `cyan`) e colore valores de KPI ("Tempo de foco" em purple). O BRAND diz que verde/amarelo/vermelho só têm sentido semântico, e `purple` (`#A78BFA`) e `cyan` (`#22D3EE`) não são oficiais. **Substituição**: série e barras em `--zn-accent`, verde só com meta atingida ou concluída, pílula de categoria neutra. Nos gráficos que adotamos, purple e cyan não aparecem; se um dia houver várias séries, seguir BRAND §7 (`accent`, depois `text-2`/`border`). A queda no período fica em `--zn-text-2`, não em warning/vermelho.
3. **Nome e plano do usuário** (avatar "LA", "Lucas Alves", "Plano gratuito", "Bom dia, Lucas"): nenhuma rota devolve o plano, e o nome só vem no `POST /login`, que o front descarta. **Decisão do Jp** (pendente desde o DESIGN-SPEC): guardar `usuario.nome` junto do token ou criar `GET /usuarios/me`. Até lá: saudação sem nome e rodapé da sidebar só com "Sair". O plano só aparece quando o RF-007 tiver rota.
4. **Gamificação**: toda a `image-2.png` (v1) fica de fora: "XP total", "Conquistas", "Nível 4", "Conquista desbloqueada", badges bloqueados, fogo "14 dias"/"Sequência", 👋, "+120". Na versão atual, a pílula verde "28 dias de dados" vira dado neutro ("N dias seguidos", em `--zn-text-2`) e o anel de hábito com check "feito hoje" não entra.
5. **Caixa alta nos rótulos de seção** (`SectionLabel`, 11px `uppercase tracking-widest`): o BRAND §4 pede "sem caixa alta gritada". **Decisão do Jp**: adotar (é rótulo pequeno, não título) em 12px com `letter-spacing: 0.08em`, ou manter sem caixa alta. Implementar sem caixa alta até a decisão.
6. **Textos de 8–11px** (eixos 8–9px, nav inferior 9px, rótulos 10px, rodapé 11px): abaixo do mínimo do BRAND (12px para legenda) e ruins no celular. Mínimo 12px; corpo 14px (o Figma usa 13px).
7. **Fundo `--zn-accent` puro com texto branco** (`PrimaryButton`, nav ativo em accent): ≈ 3,7:1. Mantidos `--zn-accent-forte` no botão e `--zn-accent-texto` no texto do item ativo.
8. **Opacidades que derrubam contraste**: rodapé e termos do auth em `text-2` a 50–55%, slogan a 45%, botão de sucesso verde com texto branco (≈ 2,5:1), barras do gráfico a 25% (`${accent}40`). Trocados por `--zn-text-2` cheio, botão sempre `--zn-accent-forte` e barras em `--zn-accent-fraco` (60%). Este ainda fica abaixo de 3:1 contra `--zn-bg-2`; a informação continua acessível pelo valor no hover/foco e pela tabela "Ver como tabela". Se o revisor exigir 3:1, subir para 75%.
9. **Copy**: "Grátis para sempre" promete algo que o projeto não definiu → "Plano gratuito · Sem cartão". "Feito para pessoas ambiciosas" sai (tom de desempenho e pressão; BRAND: calmo). Termos e Política de Privacidade não têm página → sem link por enquanto (pendência LGPD abaixo). Inglês residual do protótipo ("New", "View all", "today", "Projects", "4w/12w/6m") → português. Indicador de força da senha ("Moderada/Forte" pelo comprimento) não entra: mede só o tamanho e passaria segurança falsa; o back exige ≥ 8 e basta.
10. **Slogan "ALCANCE O SEU ÁPICE"** (e "REACH YOUR PEAK" na prancha): não consta no BRAND. **Decisão do Jp**: adotar como slogan oficial (então entra no BRAND §9). Até lá, `LogoCompleto` sem slogan.
11. **Fontes Outfit / DM Mono**: aparecem só na v1 (`image-2.png`); a versão atual do Figma é toda em Inter. Proposta, **decisão do Jp**: não adotar. Inter é a fonte oficial e o wordmark do Figma já é Inter 700 espaçado. Se o Jp quiser personalidade extra, a opção menos invasiva é DM Mono só em números tabulares (KPIs), o que exige uma nova família carregada do Google Fonts e uma emenda no BRAND §4.
12. **Tailwind e estilos inline**: tudo vira classes CSS sobre tokens + react-bootstrap. Hex do protótipo (`#3D6AE8`, `#fff`, cores com alfa `${C.accent}18`) → tokens `color-mix` em `tokens.css`.
13. **Mantido além do Figma** (sem conflito, só não desenhado lá): paleta Ctrl/⌘+K, avisos (toast), modal de meta e de confirmação, `MenuAcoes` ⋯, filtro "Arquivadas", link "Pular para o conteúdo".

## 5. Ordem sugerida de commits

1. `style:` tokens novos (1.1–1.6) + escala tipográfica + `.btn-fantasma` + `RotuloSecao` + `Vazio` novo.
2. `feat:` `Logo.tsx` + favicon (depois da decisão §2) + ícones do Figma.
3. `feat:` shell: sidebar em 2 grupos, barra superior, nav inferior no celular (remove Offcanvas e "Metas ativas" da sidebar).
4. `feat:` visão geral (saudação, KPIs compactos, "Nesta semana", grade 1fr/272, vazio do Figma).
5. `feat:` metas em cards + chips + contagens.
6. `feat:` relatórios (StatCards, gráfico com destaque da última barra).
7. `style:` autenticação (painel de 400px, lockup, inputs e rodapés).
8. `style:` detalhe da meta + anel opcional.

Atualizar `README.md` (estado do projeto), CLAUDE.md (divergência do logo) e BRAND §4/§8 nos commits correspondentes.
