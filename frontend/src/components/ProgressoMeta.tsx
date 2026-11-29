import { ProgressBar } from 'react-bootstrap'
import { formatarNumero, formatarValor } from '../services/formatos'
import type { Meta } from '../services/metas'

// BRAND.md §6: sempre com o número ao lado; verde só quando o alvo é atingido.
function ProgressoMeta({ meta }: { meta: Meta }) {
  const atingido = meta.percentual >= 100
  return (
    <div>
      <ProgressBar
        now={Math.min(100, meta.percentual)}
        variant={atingido ? 'success' : undefined}
        aria-label={`Progresso de ${meta.nome}`}
      />
      <p className="legenda tabular mb-0 mt-2">
        {formatarNumero(meta.progresso)} de {formatarValor(meta.valorAlvo, meta.unidade)} · {meta.percentual}%
        {atingido && meta.status === 'ATIVA' && ' · alvo atingido'}
      </p>
    </div>
  )
}

export default ProgressoMeta
