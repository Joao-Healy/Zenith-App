import type { ReactNode } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import BarraProgresso from '../components/BarraProgresso'
import CabecalhoPagina from '../components/CabecalhoPagina'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import Icone from '../components/Icone'
import MiniSemana from '../components/MiniSemana'
import PilulaCategoria from '../components/PilulaCategoria'
import RotuloSecao from '../components/RotuloSecao'
import { useDados } from '../components/useDados'
import { buscarDashboard } from '../services/dashboard'
import type { DashboardDados } from '../services/dashboard'
import { formatarDia, formatarDiaRelativo, formatarNumero, formatarValor, hojePorExtenso, plural, saudacao, variacaoCurta } from '../services/formatos'
import { buscarRelatorio } from '../services/relatorios'

// A visão geral mostra até 5 metas (o limite do plano gratuito); o resto em "Ver todas".
const METAS_NO_RESUMO = 5

const carregarSemana = () => buscarRelatorio(7)

function KpiCompacto({ rotulo, valor, detalhe }: { rotulo: string; valor: number; detalhe?: string }) {
  return (
    <Card className="kpi-compacto h-100">
      <span className="valor-destaque">{valor}</span>
      <div className="min-w-0">
        <p className="legenda mb-0 text-truncate">{rotulo}</p>
        {detalhe && <p className="legenda mb-0">{detalhe}</p>}
      </div>
    </Card>
  )
}

function Indicadores({ dados }: { dados: DashboardDados }) {
  const { metas, registros, diasSeguidos } = dados
  return (
    <Row className="g-3">
      <Col xs={6} lg={3}>
        <KpiCompacto rotulo="Metas ativas" valor={metas.ativas} detalhe={plural(metas.concluidas, 'concluída', 'concluídas')} />
      </Col>
      <Col xs={6} lg={3}><KpiCompacto rotulo="Registros em 7 dias" valor={registros.ultimos7Dias} /></Col>
      <Col xs={6} lg={3}><KpiCompacto rotulo="Registros em 30 dias" valor={registros.ultimos30Dias} /></Col>
      <Col xs={6} lg={3}><KpiCompacto rotulo="Dias seguidos" valor={diasSeguidos} detalhe="com registro" /></Col>
    </Row>
  )
}

// Card "Nesta semana": carrega o relatório de 7 dias à parte, com estados próprios.
function NestaSemana() {
  const { dados, erro, carregando, recarregar } = useDados(carregarSemana)

  return (
    <Card className="p-4">
      <div className="d-flex justify-content-between align-items-baseline mb-3">
        <RotuloSecao>Nesta semana</RotuloSecao>
        {dados && <span className="legenda tabular">{variacaoCurta(dados.registros.atual, dados.registros.anterior)}</span>}
      </div>
      {carregando && <Esqueleto linhas={1} altura={64} />}
      {erro && !dados && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
      {dados && (
        <>
          <MiniSemana serie={dados.serieRegistros} />
          <dl className="mini-metricas mt-3 mb-0">
            <div><dt>Registros</dt><dd>{dados.registros.atual}</dd></div>
            <div><dt>Dias com registro</dt><dd>{dados.diasComRegistro.atual} de 7</dd></div>
          </dl>
        </>
      )}
    </Card>
  )
}

function SemMetas() {
  return (
    <Vazio icone="metas" titulo="Nenhuma meta ativa" descricao="Defina metas e acompanhe o progresso aqui.">
      <Link to="/metas?nova=1" className="btn btn-primary btn-sm d-inline-flex align-items-center gap-2">
        <Icone nome="mais" tamanho={13} />
        Criar meta
      </Link>
    </Vazio>
  )
}

function MetasAtivas({ metas }: { metas: DashboardDados['evolucao'] }) {
  return (
    <Card className="p-4 h-100">
      <div className="d-flex justify-content-between align-items-baseline mb-3">
        <RotuloSecao id="metas-ativas-titulo">Metas ativas</RotuloSecao>
        <Link to="/metas" className="link-discreto">Ver todas <Icone nome="avancar" tamanho={13} /></Link>
      </div>
      {metas.length === 0 ? (
        <SemMetas />
      ) : (
        <ul className="lista-resumo" aria-labelledby="metas-ativas-titulo">
          {metas.slice(0, METAS_NO_RESUMO).map((meta) => (
            <li key={meta.id}>
              <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                <div className="min-w-0">
                  <Link to={`/metas/${meta.id}`} className="link-meta nome-resumo text-truncate d-block">{meta.nome}</Link>
                  <p className="legenda tabular mb-0">
                    {formatarNumero(meta.progresso)} / {formatarValor(meta.valorAlvo, meta.unidade)}
                    {meta.prazo && ` · Prazo: ${formatarDia(meta.prazo)}`}
                  </p>
                </div>
                <div className="d-flex align-items-center gap-2 flex-shrink-0">
                  <PilulaCategoria categoria={meta.categoria} />
                  <span className="percentual-resumo tabular">{meta.percentual}%</span>
                </div>
              </div>
              <BarraProgresso meta={meta} variante="fina" />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

function AtividadeRecente({ recentes }: { recentes: DashboardDados['recentes'] }) {
  return (
    <Card className="p-4 flex-grow-1">
      <RotuloSecao>Atividade recente</RotuloSecao>
      {recentes.length === 0 ? (
        <p className="text-secondary text-center my-4">Nenhuma atividade ainda.</p>
      ) : (
        <>
          <ul className="lista mt-2 mb-3">
            {recentes.map((r) => (
              <li key={r.id} className="d-flex align-items-center gap-3">
                <span className="icone-caixa" aria-hidden="true"><Icone nome="metas" tamanho={13} /></span>
                <div className="min-w-0 flex-grow-1">
                  <p className="mb-0 nome-resumo tabular">+{formatarValor(r.valor, r.unidade)} registrado</p>
                  <Link to={`/metas/${r.metaId}`} className="link-discreto text-truncate d-block">{r.metaNome}</Link>
                </div>
                <span className="legenda text-nowrap">{formatarDiaRelativo(r.data)}</span>
              </li>
            ))}
          </ul>
          <Link to="/relatorios" className="link-discreto">Ver relatórios <Icone nome="avancar" tamanho={13} /></Link>
        </>
      )}
    </Card>
  )
}

// Grade principal: conteúdo à esquerda e coluna de 272px à direita (a partir de xl).
function Grade({ esquerda, direita }: { esquerda: ReactNode; direita: ReactNode }) {
  return (
    <Row className="g-3">
      <Col xs={12} xl>{esquerda}</Col>
      <Col xs={12} xl="auto" className="coluna-lateral d-flex flex-column gap-3">{direita}</Col>
    </Row>
  )
}

function Resumo({ dados }: { dados: DashboardDados }) {
  return (
    <div className="d-grid gap-3">
      <Indicadores dados={dados} />
      <Grade
        esquerda={<MetasAtivas metas={dados.evolucao} />}
        direita={<><NestaSemana /><AtividadeRecente recentes={dados.recentes} /></>}
      />
    </div>
  )
}

// Primeiro acesso (Figma): sem números zerados, só o convite para criar a 1ª meta.
function PrimeiroAcesso() {
  return (
    <Grade
      esquerda={<Card className="p-4 h-100"><RotuloSecao>Metas ativas</RotuloSecao><SemMetas /></Card>}
      direita={<AtividadeRecente recentes={[]} />}
    />
  )
}

const ehPrimeiroAcesso = (d: DashboardDados) => d.metas.ativas === 0 && d.metas.concluidas === 0 && d.recentes.length === 0

function Dashboard() {
  const { dados, erro, carregando, recarregar } = useDados(buscarDashboard)
  const primeiroAcesso = dados !== null && ehPrimeiroAcesso(dados)

  return (
    <>
      <CabecalhoPagina
        titulo={primeiroAcesso ? 'Boas-vindas ao Zenith' : saudacao()}
        subtitulo={
          primeiroAcesso
            ? 'Crie sua primeira meta para começar.'
            : dados && `${hojePorExtenso()} · ${plural(dados.metas.ativas, 'meta ativa', 'metas ativas')}`
        }
        acoes={
          dados && dados.diasSeguidos > 0 && (
            <span className="pilula pilula-dado d-none d-sm-inline-flex">
              <span className="ponto" aria-hidden="true" />
              {plural(dados.diasSeguidos, 'dia seguido', 'dias seguidos')}
            </span>
          )
        }
      />
      {carregando && (
        <div className="d-grid gap-3">
          <Row className="g-3">
            {[1, 2, 3, 4].map((n) => <Col key={n} xs={6} lg={3}><Esqueleto linhas={1} altura={72} /></Col>)}
          </Row>
          <Grade esquerda={<Esqueleto linhas={1} altura={240} />} direita={<Esqueleto linhas={2} altura={160} />} />
        </div>
      )}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
      {dados && (primeiroAcesso ? <PrimeiroAcesso /> : <Resumo dados={dados} />)}
    </>
  )
}

export default Dashboard
