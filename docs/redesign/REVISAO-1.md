# Revisão 1 — redesign do front (`feature/redesign-front`)

Revisor: agente revisor (rodada 1 de 3). Diff revisado: `git diff feature/rf-006-relatorios..HEAD -- frontend` (3 commits, 44 arquivos, +1846/−590).
Testado de verdade contra o back desta branch (front :5180, back :3100, banco `zenith_redesign`), em 1280×800 e 390×844.

**O que esta mudança faz:** troca o cabeçalho antigo por um shell estilo workspace (sidebar fixa no desktop, Offcanvas no celular, busca Ctrl/⌘+K) e refaz todas as telas (auth, visão geral, metas em lista, página da meta como documento, relatórios) com componentes novos: faixa de KPI, pílula de status, menu "⋯", modais de formulário e de confirmação, toasts. Só o front muda; nenhuma dependência nova; nenhuma rota nova no back.

## O que foi verificado e está OK

- Fluxo cadastro → `/metas?nova=1` com o modal aberto → 1ª meta criada em ~10 s (RNF-003 folgado). Toast "Meta criada." e a sidebar atualiza na hora.
- Limite do plano: 6ª meta no POST e "Reativar" com 5 ativas → 403 com a mensagem do back, literal, em alerta amarelo (no modal e no topo da lista). Sem contador "X de 5".
- Login errado mostra a mensagem genérica do back; login certo leva à visão geral. Esqueci senha devolve a mensagem neutra.
- Página da meta: `#registrar` rola e foca o Valor; após registrar, limpa valor/observação, mantém data, foco volta ao Valor; alvo ≥ 100% pinta a barra de verde e mostra "Alvo atingido. Você pode concluir a meta." (sem celebração). 404 mostra "Meta não encontrada.".
- Números conferidos contra os registros criados: KPIs da visão geral (5 / 8 / 3 dias seguidos), relatório de 30 dias (8 registros, 6 de 30 dias, +300%), percentuais por meta.
- Ctrl+K abre a paleta (inclusive sobre outro modal), busca sem acento, ↑/↓/Enter/Esc funcionam; Esc fecha só a paleta.
- Celular 390px: nenhuma rolagem horizontal em `/`, `/metas`, `/metas/:id`, `/relatorios`; Offcanvas fecha ao navegar; alvos da sidebar, ⋯ e filtros com 44px.
- Sem hex solto fora de `tokens.css`; nenhum `color-mix` solto no `app.css`; `package.json` intocado; sem gamificação (busca por badge/XP/pontos/nível/conquista/ranking/parabéns); sem mock; todas as chamadas batem com rotas e campos de `backend/src/modules`; `tsc` e `npm run lint` limpos; nenhuma classe CSS própria sem uso.
- Visual: calmo e coerente com o spec (Notion/Linear). Hierarquia por peso, números tabulares, bordas em vez de sombras.

## Must fix

1. **"Criada em" mostra o dia seguinte para metas criadas à noite** (`frontend/src/pages/MetaDetalhe.tsx:44`)
   - **O que é:** a propriedade "Criada em" da página da meta.
   - **Problema:** `meta.criadoEm.slice(0, 10)` corta um timestamp em UTC (a API devolve `"2026-11-30T17:38:14.151Z"`, conferido). Uma meta criada às 22h de 30/11 em São Paulo (UTC−3) vira `2026-12-01T01:00Z` → a tela mostra "Criada em 01/12/2026". (O spec §4.4 mandou cortar a string; a instrução estava errada para timestamps.)
   - **Correção:** formatar no fuso do navegador: `new Date(meta.criadoEm).toLocaleDateString('pt-BR')`. `formatarDia` continua só para datas de calendário (`prazo`, `data`).
   - **Se pular:** toda meta criada entre 21h e 23h59 mostra a data errada. É um dado que o usuário vê na própria "ficha" da meta.

2. **Pílula "Ativa" e item "Excluir" abaixo de 4,5:1** (`frontend/src/styles/app.css:197` e `:110`)
   - **O que é:** o texto da pílula de status ATIVA (12px/500) e o item destrutivo do menu "⋯" (15px/400).
   - **Problema:** calculado com os valores reais dos tokens: `--zn-accent` sobre `--zn-accent-suave` dentro de um card (`--zn-bg-2`) = **4,06:1**; sobre `--zn-bg` = 4,48:1; com a linha em hover cai mais. `--zn-danger` sobre `--zn-bg-3` (fundo do dropdown) = **4,33:1**. O spec §6 e o BRAND exigem ≥ 4,5:1 para texto normal, e o redesign foi justamente quem prometeu fechar a dívida de contraste.
   - **Correção:** usar um tom de texto mais claro só nesses dois lugares, derivado dos oficiais (ex.: token `--zn-accent-texto: color-mix(in srgb, var(--zn-accent) 75%, white)` para a pílula e `--zn-danger-texto: color-mix(in srgb, var(--zn-danger) 80%, white)` para o "Excluir"), e recalcular. Outra saída: deixar o fundo da pílula ATIVA mais escuro (ex.: 8%).
   - **Se pular:** a pílula aparece em toda linha de meta e na página da meta; falha AA em todas as telas principais.

## Should fix

3. **Foco vai para o `<body>` depois de salvar/cancelar edição de registro e depois de excluir registro** (`frontend/src/components/RegistroForm.tsx:27`, `frontend/src/pages/MetaDetalhe.tsx:130,137-140,168`)
   - **O que é:** o fluxo de editar/excluir um item do histórico.
   - **Problema:** testado: ⋯ → Editar → Salvar → `document.activeElement` = BODY. O `key={emEdicao?.id ?? 'novo'}` desmonta o formulário e `refValor.current.focus()` roda no input antigo, que some. Mesmo resultado ao clicar "Cancelar" na edição e ao confirmar "Excluir registro" (o botão ⋯ que abriu o modal foi removido junto com a linha). Quem usa teclado ou leitor de tela volta para o topo da página.
   - **Correção:** depois do `recarregar()`, focar o campo Valor num `useEffect` do novo formulário (ex.: `autoFocus` quando vem de uma edição) e, ao excluir, focar o título "Histórico" (`tabIndex={-1}`).
   - **Se pular:** a cada edição ou exclusão o usuário de teclado perde o lugar e precisa tabular a página toda de novo.

4. **Linhas da lista de metas se sobrepõem 8px** (`frontend/src/styles/app.css:175`, `frontend/src/components/LinhaMeta.tsx:43`, `frontend/src/pages/Metas.tsx:38`)
   - **O que é:** cada linha e o cabeçalho da lista são `.row.g-2`.
   - **Problema:** o `g-2` do Bootstrap põe `margin-top: -8px` em cada `.row`; a regra local só zera esquerda/direita. Medido: linhas em y=206 (altura 67), 265, 323… → cada uma cobre 8px da anterior; o cabeçalho começa 7px acima da borda do card. Ao passar o mouse na 2ª linha, o fundo de hover cobre a divisória entre a 1ª e a 2ª; no hover da 1ª linha some a divisória do cabeçalho.
   - **Correção:** acrescentar `margin-top: 0` na regra da linha 175 (ou trocar `g-2` por `gx-2` nas duas `Row`).
   - **Se pular:** as divisórias "piscam" ao mover o mouse pela lista, justamente na tela principal.

5. **Ao trocar filtro ou período, a tela mostra os dados antigos sem indicar carregamento** (`frontend/src/pages/Metas.tsx:60-61,91-98`, `frontend/src/pages/Relatorios.tsx:103-121`, causa em `frontend/src/components/useDados.ts:27`)
   - **O que é:** o filtro Ativas/Concluídas/… e o período 7/30/90 dias.
   - **Problema:** `useDados` mantém o `dados` anterior quando `carregar` muda, então `carregando` fica `false`. Caso concreto: em "Arquivadas" sem itens, clicar "Ativas" → enquanto a resposta não chega, aparece "Você ainda não tem metas ativas." + "Criar meta" (texto do filtro novo com a lista vazia antiga), mesmo com 5 metas ativas. Em Relatórios, "7 dias" fica marcado mas o subtítulo e os números seguem os de 30 dias. Se a nova requisição falhar, aparece o erro **e** a lista antiga juntos.
   - **Correção:** remontar a área de dados por chave (`<Lista key={filtro} …>` com o `useDados` dentro), ou em `useDados` limpar `dados` quando `carregar` mudar (um `useEffect` com `setDados(null)` antes do fetch).
   - **Se pular:** em rede lenta (celular, deploy free tier) o usuário vê, por alguns segundos, uma tela que contradiz o filtro escolhido.

6. **Cadastro: erro de campo sem `aria-invalid` e foco parado no botão** (`frontend/src/pages/Cadastro.tsx:61-83,37-39`)
   - **O que é:** validação no cliente do Nome e do E-mail.
   - **Problema:** testado com o formulário vazio: `nome` e `email` ficam com `aria-invalid=null` (só a senha, via `CampoSenha`, tem `"true"`), contrariando o spec §6. E o foco não vai para o primeiro campo inválido; o leitor de tela não anuncia nada.
   - **Correção:** `aria-invalid={!!erros.nome}` / `{!!erros.email}` e, quando `encontrados` não está vazio, focar o primeiro campo com erro (`document.getElementById(Object.keys(encontrados)[0])?.focus()`).
   - **Se pular:** quem usa leitor de tela aperta "Criar conta" e não sabe por que nada aconteceu — justamente no passo medido pelo RNF-003.

7. **Alvos de toque menores que 44px no celular** (`frontend/src/components/LinhaMeta.tsx:21`, `frontend/src/pages/MetaDetalhe.tsx:161`, `frontend/src/components/LayoutApp.tsx:62`)
   - **O que é:** botões que o spec §6 pede com ≥ 44×44 abaixo de `lg`.
   - **Problema:** medido em 390px: "Registrar" de cada linha = 78×31; "Concluir meta" = 111×31; "Fechar menu" do Offcanvas = 31×31. São os botões mais usados no celular.
   - **Correção:** incluir `.btn-sm` e `.btn-close` na media query de `app.css:163` com `min-height: 44px` (e `min-width` no `.btn-close`).
   - **Se pular:** toques errados frequentes em "Registrar", que é a ação diária do produto.

8. **Toast anuncia como alerta e fica no canto no celular** (`frontend/src/components/Aviso.tsx:20-22`)
   - **O que é:** o `Aviso` ("Meta criada.", "Progresso registrado.").
   - **Problema:** o `Toast` do react-bootstrap sai com `role="alert"` (conferido na árvore de acessibilidade), que interrompe o leitor de tela; o spec pede `role="status"`. No celular ele fica em `bottom-end`, e o spec pede centro.
   - **Correção:** `<Toast role="status" aria-live="polite" …>` e `position="bottom-center"` abaixo de `sm` (ou `className` com `start-50 translate-middle-x` no contêiner em telas pequenas).
   - **Se pular:** cada confirmação curta corta o que o leitor de tela estava lendo.

9. **Página "Meta não encontrada" sem `<h1>`** (`frontend/src/pages/MetaDetalhe.tsx:115-121`)
   - **O que é:** o estado 404 da página da meta.
   - **Problema:** conferido em `/metas/abc`: `main h1` = 0. O spec §6 pede um `<h1>` por página; o leitor de tela não tem título para a tela.
   - **Correção:** renderizar `<CabecalhoPagina titulo="Meta não encontrada" trilha={[{ texto: 'Metas', para: '/metas' }]} />` e deixar o `Vazio` só com o link.
   - **Se pular:** pouca coisa visível, mas a página fica sem título acessível.

## Nice to have

10. **Sidebar faz 2 requisições a cada montagem** (`frontend/src/components/BarraLateral.tsx:35`)
    - **O que é:** `useEffect(recarregar, [pathname, alteracoes, recarregar])`.
    - **Problema:** no mount, o `useDados` já busca e esse efeito incrementa a versão e busca de novo (a 1ª resposta é descartada). Também a cada abertura do menu no celular (o Offcanvas monta outra `BarraLateral`).
    - **Correção:** pular a primeira execução (ref `montou`) ou depender só de `[pathname, alteracoes]` comparando com o valor anterior.
    - **Se pular:** `GET /metas?status=ATIVA` em dobro; irrelevante hoje, soma no RNF-001 com 1.000 usuários.

11. **Fechar o modal "Nova meta" deixa uma entrada de histórico repetida** (`frontend/src/pages/Metas.tsx:68-69`)
    - **O que é:** `abrirNova` faz push de `?nova=1` e `fecharNova` faz replace por `/metas`.
    - **Problema:** /metas → "Nova meta" → "Cancelar" → histórico fica [/metas, /metas]; o primeiro "Voltar" do navegador não faz nada visível.
    - **Correção:** em `fecharNova`, usar `navigate(-1)` quando o modal foi aberto pela própria página, ou abrir também com `replace`.
    - **Se pular:** um clique de "Voltar" perdido.

12. **Medidas soltas fora dos tokens** (`frontend/src/styles/app.css:141,192,214-215,223`)
    - **O que é:** `font-size: 0.875rem`, `1.375rem`, `border-radius: 4px`.
    - **Problema:** não é cor, então não viola a regra do hex, mas foge da escala que o próprio spec criou (`--zn-fs-*`, `--zn-radius-sm`).
    - **Correção:** `0.875rem` → criar `--zn-fs-nav` ou usar `--zn-fs-sm`; `4px` → `calc(var(--zn-radius-sm) - 2px)` ou token novo; `1.375rem` → `--zn-fs-lg`.
    - **Se pular:** a escala começa a ter exceções que o time copia.

13. **`--bs-link-hover-color-rgb: 138, 168, 255` é uma cor nova sem origem** (`frontend/src/styles/tokens.css:81`)
    - **O que é:** cor de hover de link para o Bootstrap.
    - **Problema:** o spec diz "nenhuma cor nova"; o valor não vem de `color-mix` e ninguém sabe de onde saiu (≈ accent + 30% branco).
    - **Correção:** comentar a derivação na linha ou remover e deixar o hover padrão (sublinhado).
    - **Se pular:** a próxima pessoa não sabe se pode mudar.

14. **Dica "Ctrl K" aparece no menu do celular** (`frontend/src/components/BarraLateral.tsx:77`)
    - **O que é:** o `<kbd>` do botão "Buscar…".
    - **Problema:** no Offcanvas (celular/tablet) não há teclado físico; a dica vira ruído.
    - **Correção:** `<kbd className="d-none d-lg-inline">`.
    - **Se pular:** só ruído visual.

15. **Primeiro acesso com dois botões primários e KPIs zerados** (`frontend/src/pages/Dashboard.tsx:97` e `:70-72`)
    - **O que é:** visão geral de um usuário sem metas.
    - **Problema:** "Nova meta" (cabeçalho) e "Criar primeira meta" (card) são ambos azuis e levam ao mesmo lugar; acima deles, quatro "0" grandes. Fica menos calmo que o resto.
    - **Correção:** no primeiro acesso, esconder a ação do cabeçalho (ou deixá-la secundária) e mostrar a `FaixaKpi` só depois da 1ª meta.
    - **Se pular:** primeira impressão um pouco mais poluída.

16. **Ctrl+K abre a paleta por cima do formulário aberto** (`frontend/src/components/LayoutApp.tsx:21-31`)
    - **O que é:** atalho global.
    - **Problema:** com "Nova meta" preenchido, Ctrl+K + escolher "Metas" navega para `/metas` e fecha o formulário sem aviso; o que foi digitado se perde.
    - **Correção:** ignorar o atalho quando já existe `.modal.show` (`if (document.querySelector('.modal.show')) return`).
    - **Se pular:** perda rara de um formulário curto.

Verdict: fix 1 e 2 first.
Not checked: medição do RNF-001 (< 2 s com 1.000 usuários) e Safari/iOS real (só Chromium em viewport de 390px).
