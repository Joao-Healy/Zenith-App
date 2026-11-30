import { useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CartaoMeta from '../components/CartaoMeta'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import Icone from '../components/Icone'
import MenuAcoes from '../components/MenuAcoes'
import MetaForm from '../components/MetaForm'
import ModalFormulario from '../components/ModalFormulario'
import { useAviso } from '../components/useAviso'
import { useDados } from '../components/useDados'
import { useGestaoMeta } from '../components/useGestaoMeta'
import { plural } from '../services/formatos'
import { criarMeta, listarMetas } from '../services/metas'
import type { DadosMeta, Meta, StatusMeta } from '../services/metas'

type Filtro = StatusMeta | 'TODAS'

// Ordem do Figma (Todas, Ativas, Concluídas) + Arquivadas, que só o nosso back tem.
const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: 'TODAS', rotulo: 'Todas' },
  { valor: 'ATIVA', rotulo: 'Ativas' },
  { valor: 'CONCLUIDA', rotulo: 'Concluídas' },
  { valor: 'ARQUIVADA', rotulo: 'Arquivadas' },
]

// Carrega todas as metas uma vez e filtra aqui: dá as contagens do subtítulo e
// troca de filtro sem nova requisição (como no Figma).
const carregarTodas = () => listarMetas()

const contar = (metas: Meta[], status: StatusMeta) => metas.filter((m) => m.status === status).length

function Metas() {
  const [filtro, setFiltro] = useState<Filtro>('TODAS')
  const { dados: metas, erro, carregando, recarregar } = useDados(carregarTodas)
  const { avisar } = useAviso()
  const gestao = useGestaoMeta({ aoAlterar: recarregar })
  const visiveis = metas?.filter((m) => filtro === 'TODAS' || m.status === filtro) ?? []

  // "?nova=1" na URL abre o formulário (vem da barra superior, da visão geral e do cadastro).
  const [parametros, setParametros] = useSearchParams()
  const criando = parametros.get('nova') === '1'
  const abrirNova = () => setParametros({ nova: '1' }, { replace: true })
  const fecharNova = () => setParametros({}, { replace: true })

  async function criar(dados: DadosMeta) {
    await criarMeta(dados)
    fecharNova()
    setFiltro('TODAS') // a meta nova aparece na hora
    recarregar()
    avisar('Meta criada.')
  }

  const subtitulo =
    metas && metas.length > 0
      ? `${plural(contar(metas, 'ATIVA'), 'ativa', 'ativas')} · ${plural(contar(metas, 'CONCLUIDA'), 'concluída', 'concluídas')}`
      : 'Defina e acompanhe seus objetivos de longo prazo'

  return (
    <>
      <CabecalhoPagina titulo="Metas" subtitulo={subtitulo} />

      {metas && metas.length > 0 && (
        <div role="group" aria-label="Filtrar metas por status" className="d-flex flex-wrap gap-2 mb-4">
          {FILTROS.map((f) => (
            <button key={f.valor} type="button" className="btn btn-fantasma btn-sm" aria-pressed={filtro === f.valor} onClick={() => setFiltro(f.valor)}>
              {f.rotulo}
            </button>
          ))}
        </div>
      )}

      {gestao.alerta}
      {carregando && (
        <Row className="g-3">
          {[1, 2, 3, 4].map((n) => <Col key={n} lg={6}><Esqueleto linhas={1} altura={180} /></Col>)}
        </Row>
      )}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}

      {metas?.length === 0 && (
        <Vazio icone="metas" titulo="Nenhuma meta ainda" descricao="As metas direcionam suas ações diárias. Defina uma meta e comece a avançar.">
          <Button size="sm" className="d-inline-flex align-items-center gap-2" onClick={abrirNova}>
            <Icone nome="mais" tamanho={13} />
            Criar sua primeira meta
          </Button>
        </Vazio>
      )}
      {metas && metas.length > 0 && visiveis.length === 0 && <Vazio icone="metas" titulo="Nenhuma meta neste filtro." />}
      {visiveis.length > 0 && (
        <Row className="g-3">
          {visiveis.map((meta) => (
            <Col key={meta.id} lg={6}>
              <CartaoMeta
                meta={meta}
                aoEditar={() => gestao.editar(meta)}
                menu={<MenuAcoes rotulo={`Mais ações para ${meta.nome}`} itens={gestao.itensMenu(meta)} />}
              />
            </Col>
          ))}
        </Row>
      )}

      <ModalFormulario titulo="Nova meta" aberto={criando} aoFechar={fecharNova}>
        <MetaForm aoSalvar={criar} aoCancelar={fecharNova} />
      </ModalFormulario>
      {gestao.modais}
    </>
  )
}

export default Metas
