import { useEffect, useState } from 'react'
import { Offcanvas } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import { AvisoProvider } from './Aviso'
import BarraLateral from './BarraLateral'
import Icone from './Icone'
import { LogoLateral } from './Logo'
import PaletaComandos from './PaletaComandos'

// Moldura das telas logadas: sidebar fixa (desktop) ou menu lateral (celular),
// paleta de busca (Ctrl/⌘ + K) e a área de conteúdo da página.
function LayoutApp() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [buscaAberta, setBuscaAberta] = useState(false)

  function abrirBusca() {
    setMenuAberto(false)
    setBuscaAberta(true)
  }

  // Atalho global: Ctrl + K (Windows/Linux) ou ⌘ + K (Mac).
  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault()
        setMenuAberto(false)
        setBuscaAberta(true)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [])

  // Girar o tablet até lg (992px) esconde o menu lateral: fecha o Offcanvas para não
  // deixar o fundo escuro e o foco presos num painel invisível.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 992px)')
    const aoMudar = (evento: MediaQueryListEvent) => evento.matches && setMenuAberto(false)
    desktop.addEventListener('change', aoMudar)
    return () => desktop.removeEventListener('change', aoMudar)
  }, [])

  return (
    <AvisoProvider>
      <a href="#conteudo" className="pular-conteudo btn btn-primary">Pular para o conteúdo</a>

      <div className="d-lg-flex">
        <aside className="barra-lateral-fixa d-none d-lg-flex">
          <BarraLateral aoBuscar={abrirBusca} />
        </aside>

        <div className="area-conteudo flex-grow-1">
          <header className="barra-topo d-flex d-lg-none align-items-center gap-2 px-2">
            <button type="button" className="botao-icone" aria-label="Abrir menu" onClick={() => setMenuAberto(true)}>
              <Icone nome="menu" tamanho={20} />
            </button>
            <div className="flex-grow-1"><LogoLateral /></div>
            <button type="button" className="botao-icone" aria-label="Buscar páginas e metas" onClick={abrirBusca}>
              <Icone nome="buscar" tamanho={20} />
            </button>
          </header>

          <main id="conteudo" tabIndex={-1} className="px-3 px-md-4 px-lg-5 py-4 py-lg-5">
            <div className="conteudo-largura">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      <Offcanvas show={menuAberto} onHide={() => setMenuAberto(false)} placement="start" className="d-lg-none" aria-label="Menu">
        <Offcanvas.Header closeButton closeLabel="Fechar menu" className="pb-0" />
        <Offcanvas.Body className="p-0 d-flex">
          <BarraLateral aoNavegar={() => setMenuAberto(false)} aoBuscar={abrirBusca} />
        </Offcanvas.Body>
      </Offcanvas>

      <PaletaComandos aberta={buscaAberta} aoFechar={() => setBuscaAberta(false)} />
    </AvisoProvider>
  )
}

export default LayoutApp
