import { formatarNumero, formatarValor } from '../services/formatos'
import type { Meta } from '../services/metas'

type BarraProgressoProps = {
  meta: Pick<Meta, 'nome' | 'progresso' | 'valorAlvo' | 'unidade' | 'percentual'>
  variante?: 'compacta' | 'destaque'
}

// BRAND.md §6: sempre com o número ao lado; verde só quando o alvo é atingido.
function BarraProgresso({ meta, variante = 'compacta' }: BarraProgressoProps) {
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

  if (variante === 'destaque') {
    return (
      <div>
        <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-3">
          <span className="numero">{formatarValor(meta.progresso, meta.unidade)}</span>
          <span className="legenda tabular">de {alvo} · {meta.percentual}%</span>
        </div>
        {barra}
      </div>
    )
  }

  return (
    <div>
      {barra}
      <p className="legenda tabular mb-0 mt-2">{texto}</p>
    </div>
  )
}

export default BarraProgresso
