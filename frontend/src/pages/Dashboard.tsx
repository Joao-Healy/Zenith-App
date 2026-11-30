import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CabecalhoPagina from '../components/CabecalhoPagina'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import FaixaKpi from '../components/FaixaKpi'
import LinhaMeta from '../components/LinhaMeta'
import PrimeirosPassos from '../components/PrimeirosPassos'
import { useDados } from '../components/useDados'
import { buscarDashboard } from '../services/dashboard'
import type { DashboardDados } from '../services/dashboard'
import { formatarDia, formatarValor, hojePorExtenso, plural } from '../services/formatos'

function Indicadores({ dados }: { dados: DashboardDados }) {
  const { metas, registros, diasSeguidos } = dados
  return (
    <FaixaKpi
      itens={[
        { rotulo: 'Metas ativas', valor: metas.ativas, detalhe: plural(metas.concluidas, 'concluída', 'concluídas') },
        { rotulo: 'Registros em 7 dias', valor: registros.ultimos7Dias },
        { rotulo: 'Registros em 30 dias', valor: registros.ultimos30Dias },
        {
          rotulo: 'Dias seguidos',
          valor: diasSeguidos,
          detalhe: diasSeguidos === 0 ? 'Registre hoje para começar a contagem' : 'com registro',
        },
      ]}
    />
  )
}

function Evolucao({ evolucao }: { evolucao: DashboardDados['evolucao'] }) {
  if (evolucao.length === 0) {
    return (
      <Vazio icone="metas" titulo="Nenhuma meta ativa agora.">
        <Link to="/metas?nova=1" className="btn btn-primary">Criar meta</Link>
      </Vazio>
    )
  }
  return (
    <div className="d-grid gap-1">
      {evolucao.map((meta) => <LinhaMeta key={meta.id} meta={meta} variante="compacta" />)}
    </div>
  )
}

function Recentes({ recentes }: { recentes: DashboardDados['recentes'] }) {
  if (recentes.length === 0) return <Vazio titulo="Nenhum registro ainda." descricao="Abra uma meta para registrar o progresso." />
  return (
    <>
      <ul className="lista mb-3">
        {recentes.map((r) => (
          <li key={r.id} className="d-flex align-items-baseline gap-3">
            <span className="legenda tabular">{formatarDia(r.data).slice(0, 5)}</span>
            <Link to={`/metas/${r.metaId}`} className="link-meta flex-grow-1 text-break">{r.metaNome}</Link>
            <span className="tabular text-nowrap">+{formatarValor(r.valor, r.unidade)}</span>
          </li>
        ))}
      </ul>
      <Link to="/relatorios">Ver relatórios</Link>
    </>
  )
}

function Resumo({ dados }: { dados: DashboardDados }) {
  const primeiroAcesso = dados.metas.ativas === 0 && dados.metas.concluidas === 0 && dados.recentes.length === 0

  return (
    <>
      <div className="mb-5"><Indicadores dados={dados} /></div>
      {primeiroAcesso ? (
        <PrimeirosPassos />
      ) : (
        <Row className="g-5">
          <Col lg={7}>
            <h2 className="mb-3">Evolução por meta</h2>
            <Evolucao evolucao={dados.evolucao} />
          </Col>
          <Col lg={5}>
            <h2 className="mb-3">Progresso recente</h2>
            <Recentes recentes={dados.recentes} />
          </Col>
        </Row>
      )}
    </>
  )
}

function Dashboard() {
  const { dados, erro, carregando, recarregar } = useDados(buscarDashboard)

  return (
    <>
      <CabecalhoPagina
        titulo="Visão geral"
        subtitulo={hojePorExtenso()}
        acoes={<Link to="/metas?nova=1" className="btn btn-primary">Nova meta</Link>}
      />
      {carregando && (
        <>
          <div className="mb-5"><Esqueleto linhas={1} altura={120} /></div>
          <Row className="g-5">
            <Col lg={7}><Esqueleto linhas={3} altura={56} /></Col>
            <Col lg={5}><Esqueleto linhas={3} altura={32} /></Col>
          </Row>
        </>
      )}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
      {dados && <Resumo dados={dados} />}
    </>
  )
}

export default Dashboard
