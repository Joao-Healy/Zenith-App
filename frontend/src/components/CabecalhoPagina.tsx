import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icone from './Icone'

type CabecalhoPaginaProps = {
  titulo: string
  subtitulo?: ReactNode
  // Link "‹ Metas" acima do título (páginas de detalhe).
  voltar?: { texto: string; para: string }
  acoes?: ReactNode
}

// Topo de toda página logada (PageHeader do Figma): voltar, o único <h1>, ações e subtítulo.
function CabecalhoPagina({ titulo, subtitulo, voltar, acoes }: CabecalhoPaginaProps) {
  return (
    <header className="cabecalho-pagina">
      {voltar && (
        <Link to={voltar.para} className="voltar">
          <Icone nome="voltar" tamanho={14} />
          {voltar.texto}
        </Link>
      )}
      <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div className="min-w-0">
          {/* tabIndex -1: recebe o foco quando o elemento que o tinha some (ex.: linha arquivada). */}
          <h1 tabIndex={-1} className="mb-0 text-break">{titulo}</h1>
          {subtitulo && <p className="text-secondary mt-1 mb-0">{subtitulo}</p>}
        </div>
        {acoes && <div className="d-flex flex-wrap align-items-center gap-2">{acoes}</div>}
      </div>
    </header>
  )
}

export default CabecalhoPagina
