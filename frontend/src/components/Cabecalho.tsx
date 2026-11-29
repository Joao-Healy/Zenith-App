import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/auth'

const LINKS = [
  { para: '/', texto: 'Dashboard' },
  { para: '/metas', texto: 'Metas' },
  { para: '/relatorios', texto: 'Relatórios' },
]

function Cabecalho() {
  const { sair } = useAuth()

  return (
    <Navbar className="barra-topo">
      <Container className="flex-wrap gap-2">
        <Navbar.Brand>Zenith</Navbar.Brand>

        {/* No celular a navegação desce para a segunda linha. */}
        <Nav className="order-3 order-md-2 col-12 col-md-auto me-md-auto">
          {LINKS.map((link) => (
            <Nav.Link key={link.para} as={NavLink} to={link.para} end={link.para === '/'}>
              {link.texto}
            </Nav.Link>
          ))}
        </Nav>

        <Button variant="outline-secondary" size="sm" className="order-2 order-md-3" onClick={sair}>
          Sair
        </Button>
      </Container>
    </Navbar>
  )
}

export default Cabecalho
