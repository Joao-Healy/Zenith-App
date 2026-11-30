import type { ReactNode } from 'react'
import { Button } from 'react-bootstrap'
import Alerta from './Alerta'

export function ErroCarregamento({ mensagem, aoTentar }: { mensagem: string; aoTentar: () => void }) {
  return (
    <Alerta variante="danger">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        {mensagem}
        <Button size="sm" variant="outline-secondary" onClick={aoTentar}>Tentar de novo</Button>
      </div>
    </Alerta>
  )
}

// Frase curta + uma ação clara (BRAND.md §6).
export function Vazio({ texto, children }: { texto: string; children?: ReactNode }) {
  return (
    <div className="vazio">
      <p className={children ? 'mb-3' : 'mb-0'}>{texto}</p>
      {children}
    </div>
  )
}
