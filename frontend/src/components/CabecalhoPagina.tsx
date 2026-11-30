import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Trilha = { texto: string; para?: string }

type CabecalhoPaginaProps = {
  titulo: string
  subtitulo?: ReactNode
  trilha?: Trilha[]
  acoes?: ReactNode
}

// Topo de toda página logada: trilha, o único <h1>, ações e subtítulo.
function CabecalhoPagina({ titulo, subtitulo, trilha, acoes }: CabecalhoPaginaProps) {
  return (
    <header className="cabecalho-pagina">
      {trilha && (
        <nav aria-label="Trilha">
          <ol className="trilha legenda">
            {trilha.map((item) => (
              <li key={item.texto}>{item.para ? <Link to={item.para}>{item.texto}</Link> : <span aria-current="page">{item.texto}</span>}</li>
            ))}
          </ol>
        </nav>
      )}
      <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
        {/* tabIndex -1: recebe o foco quando o elemento que o tinha some (ex.: linha arquivada). */}
        <h1 tabIndex={-1} className="mb-0 text-break">{titulo}</h1>
        {acoes && <div className="d-flex flex-wrap align-items-center gap-2">{acoes}</div>}
      </div>
      {subtitulo && <p className="legenda mt-2 mb-0">{subtitulo}</p>}
    </header>
  )
}

export default CabecalhoPagina
