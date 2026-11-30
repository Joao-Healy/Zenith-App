import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/auth'
import Icone from './Icone'
import type { NomeIcone } from './Icone'
import { LogoLateral } from './Logo'
import { PAGINAS } from './paginas'

// NavLink já marca o item ativo com a classe "active" e aria-current="page".
function ItemNav({ para, icone, texto }: { para: string; icone: NomeIcone; texto: string }) {
  return (
    <NavLink to={para} end={para === '/'} className="item-nav">
      <Icone nome={icone} />
      <span className="item-nav-texto">{texto}</span>
    </NavLink>
  )
}

// Sidebar fixa do desktop (a partir de lg). No celular, a navegação é a NavInferior.
function BarraLateral() {
  const { sair } = useAuth()
  const grupo = (n: 1 | 2) =>
    PAGINAS.filter((p) => p.grupo === n).map((p) => <ItemNav key={p.para} para={p.para} icone={p.icone} texto={p.texto} />)

  return (
    <div className="barra-lateral">
      <div className="barra-lateral-topo">
        <LogoLateral />
      </div>

      <nav aria-label="Principal" className="barra-lateral-nav">
        {grupo(1)}
        <div className="barra-lateral-divisoria">{grupo(2)}</div>
      </nav>

      <div className="barra-lateral-rodape">
        <button type="button" className="item-nav" onClick={sair}>
          <Icone nome="sair" />
          <span className="item-nav-texto">Sair</span>
        </button>
      </div>
    </div>
  )
}

export default BarraLateral
