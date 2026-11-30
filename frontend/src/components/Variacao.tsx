import { comparar, variacaoPercentual } from '../services/formatos'
import Icone from './Icone'

// Comparação com o período anterior: seta + texto. Queda não é erro, então não fica vermelha.
function Variacao({ atual, anterior }: { atual: number; anterior: number }) {
  const variacao = variacaoPercentual(atual, anterior)
  const icone = variacao === null ? null : variacao > 0 ? 'seta-cima' : variacao < 0 ? 'seta-baixo' : 'igual'

  return (
    <span className={`d-inline-flex align-items-center gap-1 ${variacao !== null && variacao > 0 ? 'variacao-acima' : ''}`}>
      {icone && <Icone nome={icone} tamanho={14} />}
      {comparar(atual, anterior)}
    </span>
  )
}

export default Variacao
