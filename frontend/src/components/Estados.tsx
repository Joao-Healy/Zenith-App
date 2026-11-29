import type { ReactNode } from 'react'
import { Alert, Button, Card, Spinner } from 'react-bootstrap'

export function Carregando() {
  return (
    <p className="d-flex align-items-center gap-2 legenda" role="status">
      <Spinner animation="border" size="sm" /> Carregando...
    </p>
  )
}

export function ErroCarregamento({ mensagem, aoTentar }: { mensagem: string; aoTentar: () => void }) {
  return (
    <Alert variant="danger" className="d-flex flex-wrap align-items-center justify-content-between gap-2">
      {mensagem}
      <Button size="sm" variant="outline-secondary" onClick={aoTentar}>Tentar de novo</Button>
    </Alert>
  )
}

export function Vazio({ texto, children }: { texto: string; children?: ReactNode }) {
  return (
    <Card body className="text-center">
      <p className="mb-3 text-secondary">{texto}</p>
      {children}
    </Card>
  )
}
