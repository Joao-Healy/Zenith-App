import type { ReactNode } from 'react'
import { Card, Col, Row } from 'react-bootstrap'

type ItemKpi = { rotulo: string; valor: ReactNode; detalhe?: ReactNode }

// Números de destaque num único card, separados por divisórias.
function FaixaKpi({ itens }: { itens: ItemKpi[] }) {
  // 4 itens: 2×2 no celular, 1×4 no desktop. 2 itens: empilhados só no celular pequeno.
  const xs = itens.length > 2 ? 6 : 12
  return (
    <Card className="faixa-kpi">
      <Row className="g-0">
        {itens.map((item) => (
          <Col key={item.rotulo} xs={xs} sm={6} lg className="faixa-kpi-item">
            <p className="legenda mb-2">{item.rotulo}</p>
            <p className="numero mb-0">{item.valor}</p>
            {item.detalhe && <div className="legenda mt-2">{item.detalhe}</div>}
          </Col>
        ))}
      </Row>
    </Card>
  )
}

export default FaixaKpi
