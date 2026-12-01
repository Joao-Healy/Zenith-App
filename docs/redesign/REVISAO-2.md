# Revisão 2 — redesign do front (`feature/redesign-front`)

Revisor: agente revisor (rodada 2 de 3). Escopo: (a) confirmar no navegador as correções do commit `4bccb84`; (b) procurar regressões em `git diff 2ad5086..HEAD -- frontend`; (c) segunda passada no diff inteiro (`feature/rf-006-relatorios..HEAD`) em PaletaComandos, LayoutApp/Offcanvas, useDados/useEnvio, Relatórios, 401 expirado e telas de auth.
Testado contra o back real (front :5180, back :3100), com o usuário `revisor2@exemplo.com` numa aba anônima minha, em 1280×800, 820×1180 / 1180×820 (iPad girando) e 390×844. `tsc` e `npm run lint` estão limpos.

**O que esta mudança faz:** o commit `4bccb84` corrige 13 itens da revisão 1. A data de criação passa a usar o fuso local; há dois tokens de texto claros para o contraste; o foco é controlado depois de editar e excluir registros; `useDados` volta a "carregando" quando o filtro muda; o Cadastro ganha `aria-invalid` e foco no erro; botões pequenos e "fechar" chegam a 44px no celular; o toast tem uma região `status` e fica centralizado no celular; a página 404 da meta ganha `<h1>`; e há limpezas de tokens.

## (a) Correções da revisão 1, conferidas no navegador

| # R1 | Resultado | Evidência |
|---|---|---|
| 1 Criada em (fuso) | **Resolvido** | `new Date(criadoEm).toLocaleDateString('pt-BR')` → "30/11/2026" para `…T17:38Z` em America/Sao_Paulo |
| 2 Contraste | **Resolvido** | pílula `rgb(123,157,255)`: 5,81:1 em card, 5,09:1 com a linha em hover; "Excluir" `--zn-danger-texto`: 5,45:1 no menu, 4,76:1 em hover |
| 3 Foco no registro | **Resolvido** | com cliques reais: Editar→Salvar e Editar→Cancelar deixam o foco no `#registro-valor`; Excluir→confirmar deixa o foco no `h2#historico-titulo` |
| 4 Linhas sobrepostas | **Resolvido** | linhas em 214–281, 281–347, 347–414… (sem sobreposição); o cabeçalho começa dentro do card |
| 5 Dados velhos ao trocar filtro | **Resolvido** | `carregando` volta a `true` quando `carregar` muda; 7/30/90 dias e os filtros mostram o esqueleto |
| 6 Cadastro a11y | **Parcial** | ver item 1 abaixo: o foco chega antes do `aria-invalid` |
| 7 Alvos 44px | **Resolvido** | "Registrar" 78×44; "fechar" do Offcanvas e do modal 60×60 |
| 8 Toast | **Resolvido** | região `role="status"` recebe o texto; toast em 16–374px no celular (centro) e no canto direito em ≥576px |
| 9 404 sem h1 | **Resolvido** | `CabecalhoPagina "Meta não encontrada"` |
| 11 Histórico duplicado | **Resolvido** | `abrirNova` usa `replace` |
| 12/13/14 Tokens, cor, kbd | **Resolvido** | medidas trocadas por tokens; comentário da derivação; `<kbd className="d-none d-lg-inline">` |

Itens 10, 15 e 16 ficaram de fora por decisão do dev; não serão repetidos aqui.

## Should fix

1. **Cadastro: o campo recebe foco antes de ficar inválido** (`frontend/src/pages/Cadastro.tsx:37-43`)
   - **O que é:** a correção do item 6 da R1, que leva o foco ao 1º campo com erro.
   - **Problema:** `setErros` só vale no próximo render, mas o `focus()` roda na mesma hora. Medido com um ouvinte de `focus` no `#nome`: no instante do foco, `aria-invalid="false"` e `aria-describedby=null`; só depois o campo passa a `"true"`/`"nome-erro"`. Por isso o leitor de tela anuncia "Nome, campo de edição" sem o erro, que era o objetivo da correção.
   - **Correção:** focar depois do render. Exemplo: guardar o campo num estado e usar `useEffect(() => { if (campoComErro) document.getElementById(campoComErro)?.focus() }, [campoComErro, erros])`, ou envolver o `setErros` em `flushSync`.
   - **Se pular:** a correção parece feita, mas quem usa leitor de tela continua sem ouvir por que o cadastro não foi enviado.

2. **Na lista de metas, o foco vai para o `<body>` depois de Arquivar/Concluir/Excluir** (`frontend/src/components/useGestaoMeta.tsx:32-58`, `frontend/src/pages/MetaDetalhe.tsx:193`)
   - **O que é:** o mesmo problema do item 3 da R1, que foi corrigido só no histórico de registros.
   - **Problema:** testado só com teclado: em /metas (filtro Ativas), ⋯ de "Quinta de novo" → ↓ ↓ → Enter em "Arquivar" → a linha some e `document.activeElement` = BODY. O mesmo vale para "Excluir" na lista (a linha e o botão ⋯ somem) e para "Concluir meta" na página da meta (o botão some quando a meta deixa de ser ATIVA).
   - **Correção:** dar a `useGestaoMeta` um destino de foco depois de uma ação que remove a linha (ex.: `aoAlterar` recebe a página, que foca o `<h1>` ou o grupo de filtros com `tabIndex={-1}`), usando o mesmo `aoFechado` do `ConfirmarAcao` para a exclusão.
   - **Se pular:** quem usa teclado volta ao topo do documento a cada arquivamento, a ação mais comum de manutenção.

3. **Paleta: ↑/↓ seleciona opções fora da área visível** (`frontend/src/components/PaletaComandos.tsx:51-61`, `frontend/src/styles/app.css:237`)
   - **O que é:** a navegação por teclado na lista de resultados (`max-height: 50vh`).
   - **Problema:** com 20 opções (4 fixas + 16 metas, o que é normal para quem arquiva metas), Ctrl+K → ↑ marca a última opção, que fica em y=922–962, enquanto a lista visível vai de 154 a 554 e `scrollTop` continua 0. A opção ativa fica fora da tela, e o Enter abre algo que o usuário não vê.
   - **Correção:** depois de mudar `indice`, chamar `document.getElementById(\`paleta-${opcoes[indice].id}\`)?.scrollIntoView({ block: 'nearest' })` num `useEffect([indice])`.
   - **Se pular:** a paleta, que é o atalho "premium" do redesign, parece quebrada para quem tem mais de ~10 metas.

4. **Offcanvas aberto + girar o tablet deixa a tela escurecida e travada** (`frontend/src/components/LayoutApp.tsx:61`)
   - **O que é:** o menu lateral do celular/tablet, escondido com `className="d-lg-none"`.
   - **Problema:** em 820×1180 abri o menu e girei para 1180×820. O painel some (`d-lg-none`), mas o backdrop do react-bootstrap continua (não recebe a classe) e o foco continua preso no Offcanvas invisível. A página inteira fica escura e o 1º toque é engolido só para fechar o menu (conferido no screenshot).
   - **Correção:** fechar o menu quando passa para `lg`: `useEffect` com `matchMedia('(min-width: 992px)')` e `addEventListener('change', e => e.matches && setMenuAberto(false))`. Também dá para passar `backdropClassName="d-lg-none"`, mas isso não solta o foco preso.
   - **Se pular:** em iPad (vertical → horizontal) o app parece congelado até o usuário tocar em qualquer lugar.

## Nice to have

5. **`ErroCarregamento` dentro da página da meta virou código morto, e falhar ao recarregar apaga a página** (`frontend/src/pages/MetaDetalhe.tsx:183`, `frontend/src/components/useDados.ts:17-18`)
   - **O que é:** efeito colateral do novo `useDados`. Agora um erro grava `dados: null`.
   - **Problema:** `erro` e `dados` nunca existem juntos, então a linha 183 nunca renderiza. E quando o `recarregar()` depois de registrar progresso falha (rede caiu), a página inteira da meta é trocada por uma caixa de erro sem título nem trilha. Antes, os dados ficavam e o erro aparecia em cima.
   - **Correção:** escolher um comportamento. Ou apagar a linha 183, ou, no `catch`, manter `dados` quando a `fonte` é a mesma (`dados: anterior?.fonte === carregar ? anterior.dados : null`).
   - **Se pular:** uma linha morta e uma tela de erro mais brusca do que precisava.

6. **"Tentar de novo" não mostra que está tentando** (`frontend/src/components/useDados.ts:26-28`)
   - **O que é:** depois de um erro, `recarregar()` mantém o resultado vigente (o erro) até a resposta chegar.
   - **Problema:** `carregando` fica `false` durante a nova tentativa. Na visão geral, um clique em "Tentar de novo" com a rede lenta não muda nada na tela, e o usuário clica de novo.
   - **Correção:** tratar o erro como "sem resultado vigente" ao recarregar (zerar `resultado` dentro de `recarregar` quando `resultado?.erro`).
   - **Se pular:** cliques repetidos; nada quebra.

7. **O mesmo aviso duas vezes seguidas não é anunciado de novo** (`frontend/src/components/Aviso.tsx:22`)
   - **O que é:** a nova região `role="status"`.
   - **Problema:** registrar progresso duas vezes em menos de 4 s faz `setMensagem("Progresso registrado.")` com o mesmo texto; o DOM da região não muda e o leitor de tela fica em silêncio na 2ª vez. O toast visual reinicia (tem `key`), mas a região não.
   - **Correção:** dar `key={alteracoes}` também à `<div role="status">`, ou limpar o texto antes de escrever.
   - **Se pular:** usuário de leitor de tela fica sem confirmação do 2º registro.

8. **Sessão expirada volta ao login sem explicar e sem voltar à página** (`frontend/src/context/AuthProvider.tsx:22-26`, `frontend/src/App.tsx:15`)
   - **O que é:** o fluxo do 401 com token vencido. É anterior ao redesign, mas foi pedido nesta passada.
   - **Problema:** testado: token inválido + "Criar meta" com o formulário preenchido → vai direto para /login, sem mensagem; o que foi digitado se perde e, depois de entrar, o usuário cai em "/" em vez de /metas. Não fica lixo (sem `modal-open` nem backdrop), o que é bom.
   - **Correção:** `Navigate to="/login" state={{ de: location, expirou: true }}`; o Login mostra "Sua sessão expirou. Entre de novo." e volta para `state.de` depois de entrar.
   - **Se pular:** confusão pontual quando o JWT vence no meio do uso.

## Também conferido, sem achado

- `useDados`: troca rápida de filtro (Ativas → Arquivadas → Ativas) não mostra resposta velha (guarda `atual` + `fonte`); 7/30/90 dias com números e eixos corretos (90 dias = 13 semanas, a 1ª parcial "02/09–07/09").
- `useEnvio`: o botão desabilitado bloqueia o Enter repetido; os erros de rede viram "Não foi possível conectar ao servidor.".
- Paleta: busca sem acento, Esc fecha só a paleta, foco volta ao campo de origem, `aria-activedescendant` correto.
- Toast no desktop continua no canto inferior direito; `.btn-sm` com 44px não quebra layout em 390px (sem rolagem horizontal).
- Nenhum hex novo, nenhuma dependência nova, sem gamificação.

Verdict: corrigir 1–4 antes; nenhum Must fix novo.
Not checked: Safari/iOS real (só Chromium com viewport ajustado) e leitor de tela real (o anúncio foi deduzido dos atributos no momento do foco).
