import type { ReactNode } from 'react'
import { Card } from 'react-bootstrap'

type CartaoNumeroProps = { titulo: ReactNode; valor: ReactNode; detalhe?: ReactNode; children?: ReactNode }

// Card isolado com um número de destaque (ex.: total de uma meta nos relatórios).
function CartaoNumero({ titulo, valor, detalhe, children }: CartaoNumeroProps) {
  return (
    <Card body className="h-100">
      <div className="mb-2">{titulo}</div>
      <p className="numero mb-1">{valor}</p>
      {detalhe && <div className="legenda mb-3">{detalhe}</div>}
      {children}
    </Card>
  )
}

export default CartaoNumero
