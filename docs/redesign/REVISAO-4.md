# Revisão 4 — front alinhado ao Figma Make (`feature/redesign-front`)

Revisor: agente revisor (rodada 4). Diff revisado: `git diff 414f4c9..HEAD -- frontend`, com 8 commits (`524fd82`..`8acff96`), 37 arquivos, +894/−582.
Referências: `docs/redesign/FIGMA-DELTA.md` (com a §4 "Não adotado") e o protótipo do Figma Make (fora do repositório: `git show acd8b77:docs/redesign/figma-make/App.tsx`).

Como testei:
- **Protótipo:** rodei o `App.tsx` de verdade (React + Tailwind + Babel num servidor local temporário, já desligado) e comparei com o app tela a tela.
- **App:** back real (:5180/:3100), em 1280×800 e 390×844, com `revisor@exemplo.com` e com o meu `revisor4@exemplo.com`. Neste último criei a meta "Meta só do mês passado", com um registro em 20/10.
- `tsc` e `npm run lint` estão limpos.

**O que esta mudança faz:** aplica o Figma Make como guia visual. Entram:
- tokens novos (raios 16/12/8, escala 14/22/28, transições de 100 ms) e o logo SVG com favicon;
- sidebar em dois grupos, barra superior com busca e "+ Nova meta", e navegação inferior no celular no lugar do Offcanvas;
- visão geral com saudação, KPIs compactos, "Nesta semana", metas ativas e atividade recente;
- metas em cards com filtro em chips e relatórios com cards de número e a barra mais recente em destaque;
- telas de entrada com painel de 400px, e a página da meta com "‹ Metas" e o histórico em card.

## (a) Fidelidade ao Figma

Os três desenhos lado a lado (Cadastro, Visão geral e o shell) estão muito próximos do protótipo: mesmo logo, a mesma sidebar de 232px com o item ativo em accent, a mesma barra superior, os mesmos raios e escala, e os chips e cards de meta. O que foi rejeitado na §4 ficou de fora corretamente: sem Hábitos, Projetos, Insights ou Google, sem nome nem plano, sem slogan, sem caixa alta, sem roxo ou ciano, e categoria em pílula neutra. Os desvios declarados ("Nesta semana" na coluna de 272px, h1 de 22px, 3 KPIs em Relatórios, sem anel de progresso, `--zn-fs-marca` e `--zn-radius-campo`) estão como descritos e são aceitáveis. Ressalvas de fidelidade aparecem nos itens 6 e 7 abaixo.

## (b) Regressões contra as rodadas 1–3

Sem regressão:
- foco no `<h1>` depois de Arquivar pelo teclado (testado: `H1 "Metas"`);
- região de anúncio fixa, com o `<span key>` dentro (`<span>Meta arquivada.</span>`);
- `aria-invalid` + `aria-describedby` antes do foco no Cadastro, mais o resumo "Corrija os campos acima para continuar.";
- 44px em busca, Sair, "+", chips, ⋯ e "Registrar progresso" no celular;
- sem rolagem horizontal (`scrollWidth` ≤ 390 em todas as telas);
- o conteúdo termina acima da navegação inferior (último elemento em y=748 com a barra em y=787);
- o aviso fica acima da navegação inferior.

A remoção do Offcanvas também elimina o problema do tablet girado (R2-4).

## (c) Padrões e contraste

- Sem hex solto fora de `tokens.css`; o hex fica só no `favicon.svg`, como decidido. Sem dependência nova (`package.json` intocado), sem mock e sem gamificação no conteúdo.
- Contraste real, calculado a partir dos tokens:

| Combinação nova | Contraste | Resultado |
|---|---|---|
| Item ativo (`--zn-accent-texto` sobre `--zn-selecionado`/bg-2) | 5,65:1 | ok |
| Barra inferior: ativo (`--zn-accent-texto` sobre bg-2) | 6,71:1 | ok |
| Barra inferior: inativo (`--zn-text-2` sobre bg-2) | 6,84:1 | ok |
| Gráfico: `--zn-accent-fraco` (75%) contra bg-2 | 3,20:1 | ok (≥ 3:1) |
| Chip ativo (`--zn-accent-texto` sobre `--zn-accent-suave`) | 6,40:1 | ok |
| Pílula neutra (`--zn-text-2` sobre `--zn-hover-borda`) | 6,36:1 | ok |
| Botão "+" do celular (`--zn-text` sobre `--zn-accent-forte`) | 4,58:1 | ok, no limite |

- `zenith-standards-scan`: **1 ERRO** (item 2) e avisos já conhecidos (`PONTOS` e `.ponto` são falso positivo; as media queries usam os breakpoints do Bootstrap).

## Must fix

1. **"Metas com registro no período" conta metas sem registro no período** (`frontend/src/pages/Relatorios.tsx` — `CartaoNumero rotulo="Metas com registro" valor={metas.length}`)
   - **O que é:** o 3º KPI de Relatórios, novo nesta rodada.
   - **Problema:** o back devolve em `metas[]` toda meta com registro no período **ou** no anterior (`backend/src/modules/relatorios/service.ts:67`, filtro `total > 0 || totalAnterior > 0`). Testado: uma meta com registro só em 20/10 e outra com registro em 30/11, relatório de 30 dias → o card mostra **"2 — no período"**, mas só 1 meta teve registro no período. Num produto que vende "números reais", é um número errado na tela.
   - **Correção:** `valor={metas.filter((m) => m.total > 0).length}`.
   - **Se pular:** o KPI infla sempre que alguém para de registrar uma meta, justamente o caso que o relatório devia mostrar.

## Should fix

2. **O scan de padrões falha (ERRO) por causa de um comentário** (`frontend/src/styles/app.css:308`)
   - **O que é:** o comentário `/* "N dias seguidos": dado neutro, não recompensa (sem verde). */`.
   - **Problema:** `zenith-standards-scan` sai com código 1 (`ERRO [GAMIFICACAO] … "recompensa"`). É falso positivo, mas a regra não aceita `zenith-ignore` para gamificação, e uma verificação pré-commit ou de CI vai reprovar.
   - **Correção:** reescrever o comentário sem a palavra (ex.: `dado neutro, sem verde`).
   - **Se pular:** o scan fica vermelho e o time aprende a ignorá-lo.

3. **KPIs da visão geral cortam o rótulo no celular** (`frontend/src/pages/Dashboard.tsx:28`, `text-truncate`)
   - **O que é:** os 4 `KpiCompacto` em 2×2 a 390px.
   - **Problema:** os cards mostram "Registros em 7 …" e "Registros em 3…" (screenshot): o número "1" perde o que significa, e "7 dias" e "30 dias" ficam indistinguíveis.
   - **Correção:** tirar `text-truncate` do rótulo (deixar quebrar em 2 linhas) ou usar rótulos curtos no celular ("7 dias", "30 dias").
   - **Se pular:** os dois KPIs centrais da visão geral ficam ambíguos no celular.

4. **Botão "Editar" do card de meta com 31px de largura no celular** (`frontend/src/components/CartaoMeta.tsx:49-51`)
   - **O que é:** o botão fantasma só com o ícone de lápis.
   - **Problema:** medido em 390px: 31×44. A regra de 44px da R1 (`app.css:214`) cobre só a altura do `.btn-sm`, e esse botão fica a 8px de "Registrar progresso", que é fácil de acertar por engano.
   - **Correção:** `min-width: 44px` no `.btn-sm` dentro da mesma media query, ou uma classe `.botao-icone` nesse botão.
   - **Se pular:** toques errados entre "Registrar progresso" e "Editar".

5. **Subtítulo de Metas com plural errado** (`frontend/src/pages/Metas.tsx:55-58`)
   - **O que é:** "{n} ativas · {m} concluídas".
   - **Problema:** com uma meta ativa, a tela mostra **"1 ativas · 0 concluídas"** (visto depois de arquivar). A visão geral já usa `plural()` corretamente.
   - **Correção:** `` `${plural(contar(metas, 'ATIVA'), 'ativa', 'ativas')} · ${plural(contar(metas, 'CONCLUIDA'), 'concluída', 'concluídas')}` ``.
   - **Se pular:** erro de português no cabeçalho de uma das telas principais.

## Nice to have

6. **"Atividade recente" quebra o título em duas linhas na coluna de 272px** (`frontend/src/pages/Dashboard.tsx:130-136`)
   - **O que é:** cada item tem a data relativa à direita.
   - **Problema:** no desktop, "+5 km registrado" vira "+5 km / registrado" porque a data ("Ontem") ocupa a direita. No Figma a data fica **abaixo** do texto ("Hoje, 7:30"), o que deixa a largura toda para o título.
   - **Correção:** mover a data para uma 3ª linha de legenda, como no protótipo.
   - **Se pular:** a coluna lateral fica mais apertada que no Figma.

7. **Formulário de registro e campos do modal sem o estilo de input do Figma** (`frontend/src/components/RegistroForm.tsx`, `frontend/src/components/MetaForm.tsx`)
   - **O que é:** o FIGMA-DELTA §3.6/§3.8 pede o input do auth (raio 12, `10px 14px`) também no registro.
   - **Problema:** só `.form-auth .form-control` recebeu o estilo. Na página da meta, os campos seguem com 38px e o raio antigo, ao lado de cards de raio 16.
   - **Correção:** levar a regra de `.form-auth .form-control` para `.form-control` geral (raio `--zn-radius-campo`).
   - **Se pular:** pequena inconsistência visual entre as telas de entrada e o app.

8. **"Dias seguidos" aparece duas vezes na visão geral** (`frontend/src/pages/Dashboard.tsx:44` e `:195-200`)
   - **O que é:** a pílula do cabeçalho ("1 dia seguido") e o 4º KPI ("1 — Dias seguidos com registro").
   - **Problema:** o mesmo dado aparece duas vezes, a 80px de distância. No Figma a pílula fala de outra coisa ("28 dias de dados").
   - **Correção:** manter só um dos dois (o KPI, que já vem com rótulo).
   - **Se pular:** ruído; nada quebra.

9. **"Sair" ao lado do "+ Nova meta" na barra do celular** (`frontend/src/components/LayoutApp.tsx:55-64`)
   - **O que é:** a decisão do FIGMA-DELTA §3.1.
   - **Problema:** o botão que encerra a sessão fica colado à ação principal (44px de distância, sem confirmação). Um toque errado desloga, e o formulário aberto se perde.
   - **Correção:** levar "Sair" para o fim da paleta (Ctrl+K) ou para um menu ⋯ da barra.
   - **Se pular:** um logout acidental de vez em quando.

10. **"Ver todas" das metas ativas abre o filtro "Todas"** (`frontend/src/pages/Dashboard.tsx:90`, `Metas.tsx:35`)
    - **O que é:** o link do card "Metas ativas".
    - **Problema:** leva a `/metas`, cujo padrão agora é "Todas", que inclui as arquivadas e concluídas.
    - **Correção:** aceitar `?filtro=ATIVA` em `/metas` e usá-lo nesse link.
    - **Se pular:** o usuário precisa clicar em "Ativas" de novo.

Verdict: corrigir 1–5 primeiro. Os itens 1, 2 e 5 são de uma linha cada; depois disso, Ship.
Not checked: Safari/iOS real, leitor de tela real e o Figma original (só o `App.tsx` exportado).
