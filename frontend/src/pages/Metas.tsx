import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import { useAviso } from '../components/useAviso'
import CabecalhoPagina from '../components/CabecalhoPagina'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import FiltroSegmentado from '../components/FiltroSegmentado'
import LinhaMeta from '../components/LinhaMeta'
import MenuAcoes from '../components/MenuAcoes'
import MetaForm from '../components/MetaForm'
import ModalFormulario from '../components/ModalFormulario'
import { useDados } from '../components/useDados'
import { useGestaoMeta } from '../components/useGestaoMeta'
import { criarMeta, listarMetas } from '../services/metas'
import type { DadosMeta, Meta, StatusMeta } from '../services/metas'

type Filtro = StatusMeta | ''

const FILTROS = [
  { valor: 'ATIVA', rotulo: 'Ativas' },
  { valor: 'CONCLUIDA', rotulo: 'Concluídas' },
  { valor: 'ARQUIVADA', rotulo: 'Arquivadas' },
  { valor: '', rotulo: 'Todas' },
] as const satisfies readonly { valor: Filtro; rotulo: string }[]

const VAZIO: Record<Filtro, string> = {
  ATIVA: 'Você ainda não tem metas ativas.',
  '': 'Você ainda não tem metas ativas.',
  CONCLUIDA: 'Nenhuma meta concluída.',
  ARQUIVADA: 'Nenhuma meta arquivada.',
}

// Cabeçalho das colunas (só a partir de md; no celular cada linha vira um bloco).
function TituloColunas() {
  return (
    <Row className="gx-2 legenda px-3 py-2 border-bottom d-none d-md-flex" aria-hidden="true">
      <Col md={4}>Nome</Col>
      <Col md={2}>Categoria</Col>
      <Col md={2}>Prazo</Col>
      <Col md>Progresso</Col>
    </Row>
  )
}

function Lista({ metas, menu }: { metas: Meta[]; menu: (meta: Meta) => ReactNode }) {
  return (
    <Card>
      <TituloColunas />
      <div className="lista-metas">
        {metas.map((meta) => <LinhaMeta key={meta.id} meta={meta} variante="completa" menu={menu(meta)} />)}
      </div>
    </Card>
  )
}

function Metas() {
  const [filtro, setFiltro] = useState<Filtro>('ATIVA')
  const carregar = useCallback(() => listarMetas(filtro || undefined), [filtro])
  const { dados: metas, erro, carregando, recarregar } = useDados(carregar)
  const { avisar } = useAviso()
  const gestao = useGestaoMeta({ aoAlterar: recarregar })

  // "?nova=1" na URL abre o formulário (vem da sidebar, da visão geral e do cadastro).
  const [parametros, setParametros] = useSearchParams()
  const criando = parametros.get('nova') === '1'
  const abrirNova = () => setParametros({ nova: '1' }, { replace: true })
  const fecharNova = () => setParametros({}, { replace: true })

  async function criar(dados: DadosMeta) {
    await criarMeta(dados)
    fecharNova()
    setFiltro('ATIVA') // a meta nova aparece na hora
    recarregar()
    avisar('Meta criada.')
  }

  return (
    <>
      <CabecalhoPagina titulo="Metas" acoes={<Button onClick={abrirNova}>Nova meta</Button>} />

      <div className="mb-4">
        <FiltroSegmentado rotulo="Filtrar metas por status" opcoes={FILTROS} valor={filtro} aoMudar={setFiltro} />
      </div>

      {gestao.alerta}
      {carregando && <Esqueleto linhas={3} altura={56} />}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}

      {metas?.length === 0 && (
        <Vazio icone="metas" titulo={VAZIO[filtro]}>
          {(filtro === 'ATIVA' || filtro === '') && <Button onClick={abrirNova}>Criar meta</Button>}
        </Vazio>
      )}
      {metas && metas.length > 0 && (
        <Lista metas={metas} menu={(meta) => <MenuAcoes rotulo={`Mais ações para ${meta.nome}`} itens={gestao.itensMenu(meta)} />} />
      )}

      <ModalFormulario titulo="Nova meta" aberto={criando} aoFechar={fecharNova}>
        <MetaForm aoSalvar={criar} aoCancelar={fecharNova} />
      </ModalFormulario>
      {gestao.modais}
    </>
  )
}

export default Metas
