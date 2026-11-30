import { formatarNumero, formatarValor } from '../services/formatos'
import type { Meta } from '../services/metas'

type BarraProgressoProps = {
  meta: Pick<Meta, 'nome' | 'progresso' | 'valorAlvo' | 'unidade' | 'percentual'>
  // fina (3px) e media (4px): só a barra, o texto fica ao lado no próprio card.
  // destaque: número grande + barra de 6px (página da meta).
  variante?: 'fina' | 'media' | 'destaque'
}

// BRAND.md §6: o número sempre aparece; verde só quando o alvo é atingido.
function BarraProgresso({ meta, variante = 'media' }: BarraProgressoProps) {
  const atingida = meta.percentual >= 100
  const alvo = formatarValor(meta.valorAlvo, meta.unidade)
  const texto = `${formatarNumero(meta.progresso)} de ${alvo} · ${meta.percentual}%`

  const barra = (
    <div
      className={`barra ${variante}`}
      role="progressbar"
      aria-label={`Progresso de ${meta.nome}`}
      aria-valuenow={Math.min(100, meta.percentual)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={texto}
    >
      <span className={atingida ? 'atingida' : undefined} style={{ width: `${Math.min(100, meta.percentual)}%` }} />
    </div>
  )

  if (variante !== 'destaque') return barra

  return (
    <div>
      <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-3">
        <span className="numero">{formatarValor(meta.progresso, meta.unidade)}</span>
        <span className="d-flex align-items-baseline gap-2">
          <span className="legenda tabular">de {alvo}</span>
          <span className={atingida ? 'numero text-success' : 'numero'}>{meta.percentual}%</span>
        </span>
      </div>
      {barra}
    </div>
  )
}

export default BarraProgresso
