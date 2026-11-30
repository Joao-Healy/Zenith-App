import { NavLink } from 'react-router-dom'
import Icone from './Icone'
import { PAGINAS } from './paginas'

// Barra de navegação fixa embaixo, só no celular/tablet (abaixo de lg), como no Figma Make.
function NavInferior() {
  return (
    <nav aria-label="Principal" className="nav-inferior d-lg-none">
      {PAGINAS.map((p) => (
        <NavLink key={p.para} to={p.para} end={p.para === '/'} className="nav-inferior-item">
          <Icone nome={p.icone} tamanho={18} />
          <span>{p.texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default NavInferior
