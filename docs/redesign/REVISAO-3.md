# Revisão 3 (final) — redesign do front (`feature/redesign-front`)

Revisor: agente revisor (rodada 3 de 3). Escopo:
- (a) confirmar as correções do commit `b5128e4`, com atenção às três que o dev não testou;
- (b) procurar regressões em `git diff 4bccb84..HEAD -- frontend`;
- (c) fazer uma passada de ponta a ponta como usuário novo, em desktop e em 390px, e uma checagem de padrões (`zenith-standards-scan`).

Testei contra o back real (front :5180, back :3100) numa aba anônima minha, com dois usuários novos: `revisor3@exemplo.com` no desktop e `revisor4@exemplo.com` no celular. `tsc` e `npm run lint` estão limpos.

**O que esta mudança faz:** o commit `b5128e4` fecha a revisão 2. Depois de arquivar, concluir ou excluir, o foco vai para o `<h1>` da página. O Cadastro usa `flushSync` para marcar o erro antes de focar o campo. A paleta rola até a opção marcada. O menu lateral fecha quando a tela chega a `lg`. `useDados` mantém os dados na tela quando uma recarga falha e volta ao "carregando" no "Tentar de novo". A região de aviso ganha `key` para anunciar mensagens repetidas.

## (a) Correções da revisão 2, conferidas no navegador

| # R2 | Resultado | Evidência |
|---|---|---|
| 1 Cadastro: foco antes do erro | **Resolvido** | um ouvinte de `focus` registra `aria-invalid="true"`, `aria-describedby="nome-erro"` e o texto "Informe seu nome." já no instante do foco; o mesmo acontece no E-mail quando só ele está errado |
| 2 Foco após ações na lista | **Resolvido** | só com teclado: ⋯ → Excluir → Tab Tab Enter → o foco fica no `H1 "Metas"`, com o anel visível. **"Concluir meta" (não testado pelo dev):** clique real → o foco fica no `H1 "Correr 50 km"`, a pílula vira "Concluída" e não aparece anel com o mouse |
| 3 Paleta rola | **Resolvido** | com 21 opções, ↑ marca a última opção, que fica em y=514–554, dentro da lista visível (154–554) |
| 4 Menu + girar o tablet | **Resolvido** | menu aberto em 820×1180 e tela girada para 1180×820: sem backdrop, sem Offcanvas e sem `overflow` travado |
| 5 Falha ao recarregar mantém a página | **Resolvido** | com `GET /metas?status=ATIVA` forçado a falhar depois de editar: a lista antiga continua e o erro aparece junto; "Tentar de novo" traz o nome novo |
| 6 "Tentar de novo" sem dados (não testado pelo dev) | **Resolvido** | `/dashboard` forçado a falhar: aparece o erro; "Tentar de novo" mostra o esqueleto (`.esqueleto` presente aos 300 ms) e, quando a resposta chega, os KPIs |
| 7 Aviso repetido (não testado pelo dev) | **Resolvido no DOM** | dois registros em menos de 1 s → o `MutationObserver` vê duas regiões `role="status"` novas com "Progresso registrado."; o toast visual continua dentro do contêiner `aria-hidden="true"`. Ver item 1 abaixo sobre como o leitor de tela trata isso |

## (b) Regressões procuradas no diff novo

- **`flushSync`** (`Cadastro.tsx:40`): roda dentro de um handler de evento, que é o uso permitido; não há render aninhado nem aviso no console. OK.
- **`matchMedia`** (`LayoutApp.tsx:35-40`): tem cleanup (`removeEventListener` no retorno). OK.
- **`useDados` mantendo dados antigos × troca de filtro:** quando o filtro muda e a nova busca falha, aparece só o erro, sem a lista do filtro anterior (`erro: true, linhas: 0`, testado com `?status=CONCLUIDA` falhando). A comparação `anterior?.fonte === carregar` separa corretamente "recarregar" de "trocar filtro". OK.
- **`focarTitulo` no `aoFechado` da exclusão:** ao cancelar a exclusão (Esc), o foco volta ao botão ⋯ (testado), porque o `restoreFocus` do Modal vence depois do `onExited`. Não houve regressão no cancelamento.
- **`<h1 tabIndex={-1}>` em todas as páginas:** sem efeito na ordem do Tab; o anel só aparece quando o foco chega pelo teclado.

## (c) Ponta a ponta como usuário novo

- **Desktop (1280):** cadastro → modal "Nova meta" já aberto → meta "Correr 50 km" (Treino, 50 km) → "Registrar" na linha → `#registrar` com foco no Valor → +5 km → toast + sidebar 10% → +45 km → "Alvo atingido" → "Concluir meta". Do cadastro à 1ª meta: ~7 s de interação (RNF-003 folgado).
- **Celular (390):** cadastro → modal em tela cheia → "Estudar inglês" (20 h) → +1,5 h com observação → visão geral (KPIs 1/1/1/1 dia, evolução 7%, recente "+1,5 horas") → relatórios (30 dias, "1 de 30", gráfico e "Por meta"). Sem rolagem horizontal em nenhuma tela (`scrollWidth` ≤ 390).
- **`zenith-standards-scan --git`:** 0 erros, 13 avisos, nenhum que bloqueie o front:
  - `GAMIFICACAO?` ×4 em `TelaAutenticacao.tsx` são falso positivo: a constante `PONTOS` guarda os tópicos do painel da marca, não é pontuação;
  - `ESTADO-CARREGANDO` ×4 nas telas de auth são falso positivo: elas não carregam dados, e o estado de envio está nos botões ("Entrando…", "Criando conta…");
  - `MEDIA-QUERY` ×4 usam os breakpoints do próprio Bootstrap (576/992) ou `prefers-reduced-motion`;
  - `SWAGGER` ×1 é do backend, fora deste diff.
- Sem hex solto fora de `tokens.css`, sem dependência nova, sem mock, sem gamificação.

## Should fix

1. **A região de aviso é recriada a cada mensagem, e leitores de tela costumam ignorar regiões "live" novas** (`frontend/src/components/Aviso.tsx:22`) — *plausível; não testei com leitor de tela real*
   - **O que é:** a correção do item 7 da R2 pôs `key={alteracoes}` na própria `<div role="status" aria-live="polite">`.
   - **Problema:** a cada aviso, o React desmonta a região e insere uma nova já com o texto dentro. Leitores como NVDA e VoiceOver só anunciam mudanças numa região live que **já existia** antes do texto mudar. Uma região que nasce preenchida costuma ficar em silêncio, e isso valeria também para o 1º aviso, que funcionava na R2.
   - **Correção:** deixar a região fixa e trocar só o conteúdo: `<div role="status" aria-live="polite" className="visually-hidden"><span key={alteracoes}>{mensagem}</span></div>`. Assim, o mesmo texto repetido continua sendo um nó novo dentro de uma região que já existia.
   - **Se pular:** o risco é perder justamente as confirmações ("Meta criada.", "Progresso registrado.") que motivaram a troca do `role="alert"`.

## Nice to have

2. **"Excluir meta?" abre com o foco no diálogo, não em "Cancelar"** (`frontend/src/components/ConfirmarAcao.tsx:37`)
   - **O que é:** o spec §5 pede foco inicial no botão seguro.
   - **Problema:** com interação real (teclado ou mouse pelo menu ⋯), `document.activeElement` é o `div.modal`. O `autoFocus` do botão perde para o `autoFocus` do Modal. É preciso um Tab para chegar a "Cancelar". Nada perigoso acontece, porque o Enter no diálogo não exclui.
   - **Correção:** usar `onEntered` no `Modal` para focar o botão Cancelar (via `ref`), em vez do `autoFocus`.
   - **Se pular:** um Tab a mais; diferença pequena em relação ao spec.

3. **O toast cobre o ⋯ do registro mais recente no celular** (`frontend/src/styles/app.css:113-114`)
   - **O que é:** o aviso centralizado no rodapé em 390px.
   - **Problema:** depois de "Registrar", o toast (y=780–828) fica por 4 s sobre o botão "Ações do registro de 30/11/2026" (y=756–800).
   - **Correção:** `padding-bottom` extra no `main` em telas pequenas, ou levar o toast para o topo abaixo da barra (`top: var(--zn-topo-altura)`).
   - **Se pular:** quem quer corrigir o registro que acabou de lançar espera 4 s.

4. **Botões do formulário em modal ficam com 38px no celular** (`frontend/src/components/MetaForm.tsx:69-73`, `frontend/src/components/RegistroForm.tsx:54-57`)
   - **O que é:** "Criar meta", "Cancelar" e "Registrar" (tamanho normal, não `btn-sm`).
   - **Problema:** a regra de 44px cobre `.btn-sm` e o "fechar", mas esses botões ficam com 38px.
   - **Correção:** acrescentar `.btn` à mesma media query de `app.css:166`.
   - **Se pular:** pequena perda de conforto no toque.

5. **Pendente das rodadas anteriores (o dev decidiu adiar):** R1-10 (sidebar busca duas vezes), R1-15 (dois CTAs no 1º acesso), R1-16 (Ctrl+K sobre formulário aberto) e R2-8 (sessão expirada sem aviso e sem voltar à página). Nenhum é regressão; ficam como dívida conhecida.

Verdict: Ship. (Item 1 é uma linha e vale fazer antes do merge, mas não bloqueia.)
Not checked: leitor de tela real (NVDA/VoiceOver) para o item 1 e Safari/iOS de verdade.
