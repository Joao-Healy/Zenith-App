import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { AvisoProvider } from './Aviso'
import BarraLateral from './BarraLateral'
import Icone from './Icone'
import { LogoLateral } from './Logo'
import NavInferior from './NavInferior'
import { nomeDaSecao } from './paginas'
import PaletaComandos from './PaletaComandos'

// Moldura das telas logadas: sidebar fixa (desktop), barra superior com busca e
// "Nova meta", barra de navegação inferior (celular) e a área de conteúdo da página.
function LayoutApp() {
  const { sair } = useAuth()
  const { pathname } = useLocation()
  const [buscaAberta, setBuscaAberta] = useState(false)

  // Atalho global: Ctrl + K (Windows/Linux) ou ⌘ + K (Mac).
  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault()
        setBuscaAberta(true)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [])

  return (
    <AvisoProvider>
      <a href="#conteudo" className="pular-conteudo btn btn-primary">Pular para o conteúdo</a>

      <div className="d-lg-flex">
        <aside className="barra-lateral-fixa d-none d-lg-flex">
          <BarraLateral />
        </aside>

        <div className="area-conteudo flex-grow-1">
          <header className="barra-topo">
            <span className="barra-topo-secao d-none d-lg-inline">{nomeDaSecao(pathname)}</span>
            <div className="d-lg-none"><LogoLateral /></div>

            <div className="d-flex align-items-center gap-1 ms-auto">
              <button
                type="button"
                className="botao-icone"
                aria-label="Buscar páginas e metas (Ctrl K)"
                title="Buscar (Ctrl K)"
                onClick={() => setBuscaAberta(true)}
              >
                <Icone nome="buscar" tamanho={16} />
              </button>
              <button type="button" className="botao-icone d-lg-none" aria-label="Sair" onClick={sair}>
                <Icone nome="sair" tamanho={16} />
              </button>
              <Link to="/metas?nova=1" className="btn btn-primary btn-sm ms-1 d-none d-lg-inline-flex align-items-center gap-2">
                <Icone nome="mais" tamanho={13} />
                Nova meta
              </Link>
              <Link to="/metas?nova=1" className="botao-icone botao-icone-primario d-lg-none" aria-label="Nova meta">
                <Icone nome="mais" tamanho={16} />
              </Link>
            </div>
          </header>

          <main id="conteudo" tabIndex={-1} className="conteudo">
            <div className="conteudo-largura">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      <NavInferior />
      <PaletaComandos aberta={buscaAberta} aoFechar={() => setBuscaAberta(false)} />
    </AvisoProvider>
  )
}

export default LayoutApp
