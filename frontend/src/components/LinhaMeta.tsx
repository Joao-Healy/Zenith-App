import type { ReactNode } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { formatarDia } from '../services/formatos'
import { CATEGORIAS } from '../services/metas'
import type { Meta } from '../services/metas'
import BarraProgresso from './BarraProgresso'
import PilulaStatus from './PilulaStatus'

type LinhaMetaProps = {
  meta: Meta
  variante: 'compacta' | 'completa'
  // Menu "⋯" da linha (só na variante completa).
  menu?: ReactNode
}

// Só o nome é link: a linha inteira não é clicável, para não aninhar botões em link.
function LinhaMeta({ meta, variante, menu }: LinhaMetaProps) {
  const nome = <Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link>
  const registrar = (
    <Link to={`/metas/${meta.id}#registrar`} className="btn btn-outline-secondary btn-sm" aria-label={`Registrar progresso em ${meta.nome}`}>
      Registrar
    </Link>
  )

  if (variante === 'compacta') {
    return (
      <div className="linha-meta compacta">
        <div className="d-flex justify-content-between align-items-baseline gap-3 mb-2">
          <h3 className="nome-meta">{nome}</h3>
          <span className="legenda text-nowrap">{CATEGORIAS[meta.categoria]}</span>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="flex-grow-1"><BarraProgresso meta={meta} /></div>
          {registrar}
        </div>
      </div>
    )
  }

  // Celular: nome + ações na 1ª linha, legenda e barra abaixo. A partir de md: colunas.
  return (
    <Row className="linha-meta gx-2 gy-2 mt-0 align-items-center">
      <Col xs md={4}>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <h3 className="nome-meta">{nome}</h3>
          <PilulaStatus status={meta.status} />
        </div>
        <p className="legenda mb-0 d-md-none">
          {CATEGORIAS[meta.categoria]}
          {meta.prazo && ` · prazo ${formatarDia(meta.prazo)}`}
        </p>
      </Col>
      <Col xs="auto" className="order-md-last d-flex align-items-center gap-1">
        {registrar}
        {menu}
      </Col>
      <Col md={2} className="d-none d-md-block">{CATEGORIAS[meta.categoria]}</Col>
      <Col md={2} className="d-none d-md-block tabular">{meta.prazo ? formatarDia(meta.prazo) : '—'}</Col>
      <Col xs={12} md><BarraProgresso meta={meta} /></Col>
    </Row>
  )
}

export default LinhaMeta
