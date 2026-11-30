import { useCallback, useState } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CartaoNumero from '../components/CartaoNumero'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import FaixaKpi from '../components/FaixaKpi'
import FiltroSegmentado from '../components/FiltroSegmentado'
import GraficoBarras from '../components/GraficoBarras'
import PilulaStatus from '../components/PilulaStatus'
import { useDados } from '../components/useDados'
import Variacao from '../components/Variacao'
import { formatarDia, formatarNumero, formatarValor } from '../services/formatos'
import { buscarRelatorio } from '../services/relatorios'
import type { Intervalo, Periodo, Relatorio } from '../services/relatorios'

const PERIODOS = [
  { valor: 7, rotulo: '7 dias' },
  { valor: 30, rotulo: '30 dias' },
  { valor: 90, rotulo: '90 dias' },
] as const satisfies readonly { valor: Periodo; rotulo: string }[]

// "29/11" no dia; "22/11–28/11" quando a barra cobre vários dias (90 dias = semanas).
const curto = (dia: string) => formatarDia(dia).slice(0, 5)
const barras = (serie: Intervalo[]) =>
  serie.map((i) => ({
    rotulo: i.inicio === i.fim ? curto(i.inicio) : `${curto(i.inicio)}–${curto(i.fim)}`,
    valor: i.valor,
  }))

function PorMeta({ metas }: { metas: Relatorio['metas'] }) {
  return (
    <>
      <h2 className="mb-3">Por meta</h2>
      <Row className="g-4">
        {metas.map((meta) => (
          <Col key={meta.id} lg={6}>
            <CartaoNumero
              titulo={
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <h3 className="mb-0"><Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link></h3>
                  {meta.status !== 'ATIVA' && <PilulaStatus status={meta.status} />}
                </div>
              }
              valor={formatarValor(meta.total, meta.unidade)}
              detalhe={<Variacao atual={meta.total} anterior={meta.totalAnterior} />}
            >
              <GraficoBarras
                titulo="Evolução no período"
                barras={barras(meta.serie)}
                formatar={(valor) => formatarValor(valor, meta.unidade)}
              />
            </CartaoNumero>
          </Col>
        ))}
      </Row>
    </>
  )
}

function Conteudo({ relatorio }: { relatorio: Relatorio }) {
  const { registros, diasComRegistro, serieRegistros, metas, dias } = relatorio

  if (registros.atual === 0 && registros.anterior === 0) {
    return (
      <Vazio icone="relatorios" titulo={`Ainda não há registros nestes ${dias} dias.`}>
        <Link to="/metas" className="btn btn-primary">Ir para metas</Link>
      </Vazio>
    )
  }

  return (
    <>
      <div className="mb-4">
        <FaixaKpi
          itens={[
            {
              rotulo: 'Registros no período',
              valor: registros.atual,
              detalhe: <Variacao atual={registros.atual} anterior={registros.anterior} />,
            },
            {
              rotulo: 'Dias com registro',
              valor: `${diasComRegistro.atual} de ${dias}`,
              detalhe: <Variacao atual={diasComRegistro.atual} anterior={diasComRegistro.anterior} />,
            },
          ]}
        />
      </div>

      <Card body className="mb-5">
        <GraficoBarras titulo="Registros ao longo do tempo" barras={barras(serieRegistros)} formatar={formatarNumero} />
      </Card>

      {metas.length > 0 && <PorMeta metas={metas} />}
    </>
  )
}

function Relatorios() {
  const [dias, setDias] = useState<Periodo>(30)
  const carregar = useCallback(() => buscarRelatorio(dias), [dias])
  const { dados, erro, carregando, recarregar } = useDados(carregar)

  return (
    <>
      <CabecalhoPagina
        titulo="Relatórios"
        subtitulo={dados && `De ${formatarDia(dados.inicio)} a ${formatarDia(dados.fim)}`}
        acoes={<FiltroSegmentado rotulo="Período do relatório" opcoes={PERIODOS} valor={dias} aoMudar={setDias} />}
      />

      {carregando && (
        <>
          <div className="mb-4"><Esqueleto linhas={1} altura={120} /></div>
          <Esqueleto linhas={1} altura={160} />
        </>
      )}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
      {dados && <Conteudo key={dados.dias} relatorio={dados} />}
    </>
  )
}

export default Relatorios
