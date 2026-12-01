import type { ReactNode } from 'react'
import { Card } from 'react-bootstrap'

type CartaoNumeroProps = { rotulo: string; valor: ReactNode; detalhe?: ReactNode }

// Número de destaque num card próprio (StatCard do Figma): rótulo, valor e uma linha de contexto.
function CartaoNumero({ rotulo, valor, detalhe }: CartaoNumeroProps) {
  return (
    <Card className="p-4 h-100">
      <p className="legenda mb-2">{rotulo}</p>
      <p className="numero mb-0">{valor}</p>
      {detalhe && <div className="legenda mt-2">{detalhe}</div>}
    </Card>
  )
}

export default CartaoNumero
