import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

type CabecalhoProps = {
  aoSair: () => void
}

function Cabecalho({ aoSair }: CabecalhoProps) {
  return (
    <Navbar className="border-bottom">
      <Container>
        <Navbar.Brand>Zenith</Navbar.Brand>

        <Nav>
          <Nav.Link as={NavLink} to="/" end>
            Dashboard
          </Nav.Link>
          <Nav.Link as={NavLink} to="/metas">
            Metas
          </Nav.Link>
        </Nav>

        <Button variant="outline-secondary" size="sm" onClick={aoSair}>
          Sair
        </Button>
      </Container>
    </Navbar>
  )
}

export default Cabecalho
