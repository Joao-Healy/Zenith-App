import { Card, Col, Container, ListGroup, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CartaoNumero from '../components/CartaoNumero'
import { Carregando, ErroCarregamento, Vazio } from '../components/Estados'
import ProgressoMeta from '../components/ProgressoMeta'
import { useDados } from '../components/useDados'
import { buscarDashboard } from '../services/dashboard'
import type { DashboardDados } from '../services/dashboard'
import { formatarDia, formatarValor } from '../services/formatos'

function Resumo({ dados }: { dados: DashboardDados }) {
  const { metas, registros, diasSeguidos, evolucao, recentes } = dados

  return (
    <>
      <Row className="g-3 mb-4">
        <Col xs={6} lg={3}>
          <CartaoNumero rotulo="Metas ativas" valor={metas.ativas} detalhe={`${metas.concluidas} concluídas`} />
        </Col>
        <Col xs={6} lg={3}>
          <CartaoNumero rotulo="Registros em 7 dias" valor={registros.ultimos7Dias} />
        </Col>
        <Col xs={6} lg={3}>
          <CartaoNumero rotulo="Registros em 30 dias" valor={registros.ultimos30Dias} />
        </Col>
        <Col xs={6} lg={3}>
          <CartaoNumero rotulo="Dias seguidos com registro" valor={diasSeguidos} />
        </Col>
      </Row>

      <Row className="g-3">
        <Col lg={7}>
          <h2 className="mb-3">Evolução por meta</h2>
          {evolucao.length === 0 ? (
            <Vazio texto="Você ainda não tem metas ativas.">
              <Link to="/metas" className="btn btn-primary">Criar meta</Link>
            </Vazio>
          ) : (
            <div className="d-grid gap-3">
              {evolucao.map((meta) => (
                <Card body key={meta.id}>
                  <h3 className="mb-3">
                    <Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link>
                  </h3>
                  <ProgressoMeta meta={meta} />
                </Card>
              ))}
            </div>
          )}
        </Col>

        <Col lg={5}>
          <h2 className="mb-3">Progresso recente</h2>
          {recentes.length === 0 ? (
            <Vazio texto="Nenhum registro ainda. Abra uma meta para registrar progresso." />
          ) : (
            <Card>
              <ListGroup variant="flush">
                {recentes.map((r) => (
                  <ListGroup.Item key={r.id} className="bg-transparent d-flex justify-content-between gap-3">
                    <div>
                      <Link to={`/metas/${r.metaId}`} className="link-meta">{r.metaNome}</Link>
                      <div className="legenda">{formatarDia(r.data)}</div>
                    </div>
                    <span className="tabular text-nowrap">+{formatarValor(r.valor, r.unidade)}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card>
          )}
        </Col>
      </Row>
    </>
  )
}

function Dashboard() {
  const { dados, erro, carregando, recarregar } = useDados(buscarDashboard)

  return (
    <main>
      <Container className="pagina">
        <h1 className="mb-1">Dashboard</h1>
        <p className="text-secondary mb-4">Seu progresso em um só lugar.</p>
        {carregando && <Carregando />}
        {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
        {dados && <Resumo dados={dados} />}
      </Container>
    </main>
  )
}

export default Dashboard
