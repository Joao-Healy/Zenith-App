import { comparar, variacaoCurta, variacaoPercentual } from '../services/formatos'
import Icone from './Icone'

type VariacaoProps = { atual: number; anterior: number; destaque?: boolean }

// Comparação com o período anterior: seta + texto. Queda não é erro, então não fica vermelha.
// "destaque": número grande ("↑ +24%") com "vs. período anterior" ao lado, como no Figma.
function Variacao({ atual, anterior, destaque = false }: VariacaoProps) {
  const variacao = variacaoPercentual(atual, anterior)
  const icone = variacao === null ? null : variacao > 0 ? 'seta-cima' : variacao < 0 ? 'seta-baixo' : 'igual'
  const cor = variacao !== null && variacao > 0 ? 'variacao-acima' : ''

  if (destaque && variacao !== null) {
    return (
      <p className="d-flex flex-wrap align-items-baseline gap-2 mb-0">
        <span className={`valor-destaque d-inline-flex align-items-center gap-1 ${cor}`}>
          {icone && <Icone nome={icone} tamanho={18} />}
          {variacaoCurta(atual, anterior)}
        </span>
        <span className="legenda">vs. período anterior</span>
        <span className="visually-hidden">({comparar(atual, anterior)})</span>
      </p>
    )
  }

  return (
    <span className={`d-inline-flex align-items-center gap-1 ${cor}`}>
      {icone && <Icone nome={icone} tamanho={14} />}
      {comparar(atual, anterior)}
    </span>
  )
}

export default Variacao
