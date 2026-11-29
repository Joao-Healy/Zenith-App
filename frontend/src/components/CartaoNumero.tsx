import type { ReactNode } from 'react'
import { Card } from 'react-bootstrap'

// Número de destaque (KPI) com rótulo e, se houver, uma linha de contexto.
function CartaoNumero({ rotulo, valor, detalhe }: { rotulo: string; valor: ReactNode; detalhe?: ReactNode }) {
  return (
    <Card body className="h-100">
      <p className="legenda mb-2">{rotulo}</p>
      <p className="numero mb-0">{valor}</p>
      {detalhe && <p className="legenda mb-0 mt-2">{detalhe}</p>}
    </Card>
  )
}

export default CartaoNumero
