import { useCallback, useState } from 'react'
import { Card, Col, Container, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CartaoNumero from '../components/CartaoNumero'
import { Carregando, ErroCarregamento, Vazio } from '../components/Estados'
import GraficoBarras from '../components/GraficoBarras'
import { useDados } from '../components/useDados'
import { formatarDia, formatarNumero, formatarValor } from '../services/formatos'
import { buscarRelatorio } from '../services/relatorios'
import type { Intervalo, Periodo, Relatorio } from '../services/relatorios'

// "29/11" no dia; "22/11–28/11" quando a barra cobre vários dias.
const curto = (dia: string) => formatarDia(dia).slice(0, 5)
const barras = (serie: Intervalo[]) =>
  serie.map((i) => ({
    rotulo: i.inicio === i.fim ? curto(i.inicio) : `${curto(i.inicio)}–${curto(i.fim)}`,
    valor: i.valor,
  }))

// Comparação com o período anterior, em texto (não depende de cor).
function comparar(atual: number, anterior: number) {
  if (anterior === 0) return 'sem dados no período anterior'
  const variacao = Math.round(((atual - anterior) / anterior) * 100)
  if (variacao === 0) return 'igual ao período anterior'
  return `${Math.abs(variacao)}% ${variacao > 0 ? 'acima' : 'abaixo'} do período anterior`
}

function Conteudo({ relatorio }: { relatorio: Relatorio }) {
  const { registros, diasComRegistro, serieRegistros, metas, dias } = relatorio

  if (registros.atual === 0 && registros.anterior === 0) {
    return (
      <Vazio texto="Ainda não há registros neste período.">
        <Link to="/metas" className="btn btn-primary">Registrar progresso</Link>
      </Vazio>
    )
  }

  return (
    <>
      <Row className="g-3 mb-4">
        <Col sm={6}>
          <CartaoNumero rotulo="Registros no período" valor={registros.atual} detalhe={comparar(registros.atual, registros.anterior)} />
        </Col>
        <Col sm={6}>
          <CartaoNumero rotulo="Dias com registro" valor={`${diasComRegistro.atual} de ${dias}`} detalhe={comparar(diasComRegistro.atual, diasComRegistro.anterior)} />
        </Col>
      </Row>

      <Card body className="mb-4">
        <GraficoBarras titulo="Registros ao longo do tempo" barras={barras(serieRegistros)} formatar={formatarNumero} />
      </Card>

      <h2 className="mb-3">Por meta</h2>
      <Row className="g-3">
        {metas.map((meta) => (
          <Col key={meta.id} lg={6}>
            <Card body className="h-100">
              <h3 className="mb-1">
                <Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link>
              </h3>
              <p className="numero mb-1">{formatarValor(meta.total, meta.unidade)}</p>
              <p className="legenda mb-3">{comparar(meta.total, meta.totalAnterior)}</p>
              <GraficoBarras
                titulo="Evolução no período"
                barras={barras(meta.serie)}
                formatar={(valor) => formatarValor(valor, meta.unidade)}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}

function Relatorios() {
  const [dias, setDias] = useState<Periodo>(30)
  const carregar = useCallback(() => buscarRelatorio(dias), [dias])
  const { dados, erro, carregando, recarregar } = useDados(carregar)

  return (
    <main>
      <Container className="pagina">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <h1 className="mb-0">Relatórios</h1>
          <Form.Select className="w-auto" aria-label="Período do relatório" value={dias} onChange={(e) => setDias(Number(e.target.value) as Periodo)}>
            <option value={7}>Últimos 7 dias</option>
            <option value={30}>Últimos 30 dias</option>
            <option value={90}>Últimos 90 dias</option>
          </Form.Select>
        </div>

        {carregando && <Carregando />}
        {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
        {dados && <Conteudo key={dados.dias} relatorio={dados} />}
      </Container>
    </main>
  )
}

export default Relatorios
