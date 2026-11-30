import { CATEGORIAS } from '../services/metas'
import type { Categoria } from '../services/metas'

// Categoria da meta em pílula neutra: cor de categoria seria decoração (BRAND.md §2).
function PilulaCategoria({ categoria }: { categoria: Categoria }) {
  return <span className="pilula pilula-neutra">{CATEGORIAS[categoria]}</span>
}

export default PilulaCategoria
