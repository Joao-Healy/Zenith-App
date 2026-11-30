import { useState } from 'react'
import { ErroApi, mensagemDeErro } from '../services/api'
import { atualizarMeta, excluirMeta } from '../services/metas'
import type { DadosMeta, Meta, StatusMeta } from '../services/metas'
import Alerta from './Alerta'
import { useAviso } from './useAviso'
import ConfirmarAcao from './ConfirmarAcao'
import type { ItemMenu } from './MenuAcoes'
import MetaForm from './MetaForm'
import ModalFormulario from './ModalFormulario'

// Depois de arquivar/concluir/excluir, a linha (ou o botão) que tinha o foco some:
// o foco vai para o título da página em vez de cair no <body>.
const focarTitulo = () => document.querySelector<HTMLElement>('#conteudo h1')?.focus()

const AVISO_STATUS: Record<StatusMeta, string> = {
  ATIVA: 'Meta reativada.',
  CONCLUIDA: 'Meta concluída.',
  ARQUIVADA: 'Meta arquivada.',
}

type Opcoes = {
  aoAlterar: () => void
  // Para onde ir depois de excluir (na página da meta, voltar para a lista).
  aoExcluir?: () => void
}

// Ações do menu "⋯" de uma meta (lista e página da meta): mudar status, editar e excluir.
// Devolve os itens do menu, o alerta de erro e os modais que a página precisa renderizar.
export function useGestaoMeta({ aoAlterar, aoExcluir = aoAlterar }: Opcoes) {
  const { avisar } = useAviso()
  const [emEdicao, setEmEdicao] = useState<Meta | null>(null)
  const [aExcluir, setAExcluir] = useState<Meta | null>(null)
  const [erro, setErro] = useState<{ mensagem: string; limite: boolean } | null>(null)

  async function mudarStatus(meta: Meta, status: StatusMeta) {
    setErro(null)
    try {
      await atualizarMeta(meta.id, { status })
      avisar(AVISO_STATUS[status])
      aoAlterar()
      focarTitulo()
    } catch (e) {
      // 403 ao reativar = limite de metas ativas do plano gratuito.
      setErro({ mensagem: mensagemDeErro(e), limite: e instanceof ErroApi && e.status === 403 })
    }
  }

  async function salvarEdicao(dados: DadosMeta) {
    if (!emEdicao) return
    await atualizarMeta(emEdicao.id, dados)
    setEmEdicao(null)
    avisar('Alterações salvas.')
    aoAlterar()
  }

  async function confirmarExclusao() {
    if (!aExcluir) return
    await excluirMeta(aExcluir.id)
    setAExcluir(null)
    avisar('Meta excluída.')
    aoExcluir()
  }

  function itensMenu(meta: Meta): ItemMenu[] {
    const status: ItemMenu[] =
      meta.status === 'ATIVA'
        ? [
            { texto: 'Concluir', aoClicar: () => mudarStatus(meta, 'CONCLUIDA') },
            { texto: 'Arquivar', aoClicar: () => mudarStatus(meta, 'ARQUIVADA') },
          ]
        : [{ texto: 'Reativar', aoClicar: () => mudarStatus(meta, 'ATIVA') }]
    return [
      ...status,
      { texto: 'Editar', aoClicar: () => setEmEdicao(meta) },
      { texto: 'Excluir', aoClicar: () => setAExcluir(meta), perigo: true },
    ]
  }

  const alerta = erro && (
    <Alerta variante={erro.limite ? 'warning' : 'danger'} focar>
      {erro.mensagem}
    </Alerta>
  )

  const modais = (
    <>
      <ModalFormulario titulo="Editar meta" aberto={emEdicao !== null} aoFechar={() => setEmEdicao(null)}>
        <MetaForm key={emEdicao?.id} meta={emEdicao} aoSalvar={salvarEdicao} aoCancelar={() => setEmEdicao(null)} />
      </ModalFormulario>
      <ConfirmarAcao
        aberto={aExcluir !== null}
        titulo="Excluir meta?"
        texto={`“${aExcluir?.nome ?? ''}” e todos os registros dela serão apagados. Isso não pode ser desfeito.`}
        rotuloConfirmar="Excluir meta"
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setAExcluir(null)}
        aoFechado={focarTitulo}
      />
    </>
  )

  return { itensMenu, mudarStatus, editar: setEmEdicao, alerta, modais }
}
