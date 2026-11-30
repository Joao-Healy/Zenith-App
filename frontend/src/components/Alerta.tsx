import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Alert } from 'react-bootstrap'
import Icone from './Icone'

type AlertaProps = {
  variante: 'danger' | 'warning' | 'success'
  children: ReactNode
  // Leva o foco ao alerta ao aparecer (erro de envio de formulário).
  focar?: boolean
  className?: string
}

function Alerta({ variante, children, focar = false, className }: AlertaProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (focar) ref.current?.focus()
  }, [focar])

  return (
    <Alert ref={ref} variant={variante} tabIndex={focar ? -1 : undefined} className={className}>
      <Icone nome={variante === 'success' ? 'check' : 'alerta'} />
      <div className="flex-grow-1">{children}</div>
    </Alert>
  )
}

export default Alerta
