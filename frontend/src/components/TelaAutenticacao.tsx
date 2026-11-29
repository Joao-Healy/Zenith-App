import type { ReactNode } from 'react'
import { Card, Container } from 'react-bootstrap'

type TelaAutenticacaoProps = {
  titulo: string
  children: ReactNode
}

// Moldura comum das telas de Login e Cadastro.
function TelaAutenticacao({ titulo, children }: TelaAutenticacaoProps) {
  return (
    <main className="pagina-auth">
      <Container style={{ maxWidth: 420 }}>
        <h1 className="mb-4 text-center">Zenith</h1>

        <Card body>
          <h2 className="h5 mb-3">{titulo}</h2>
          {children}
        </Card>
      </Container>
    </main>
  )
}

export default TelaAutenticacao
