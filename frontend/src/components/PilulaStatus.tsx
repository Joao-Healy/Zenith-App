import type { StatusMeta } from '../services/metas'

// Informativa, não é prêmio: sempre com texto, cor só reforça.
const STATUS = {
  ATIVA: { rotulo: 'Ativa', classe: 'pilula-ativa' },
  CONCLUIDA: { rotulo: 'Concluída', classe: 'pilula-concluida' },
  ARQUIVADA: { rotulo: 'Arquivada', classe: 'pilula-arquivada' },
}

function PilulaStatus({ status }: { status: StatusMeta }) {
  return <span className={`pilula ${STATUS[status].classe}`}>{STATUS[status].rotulo}</span>
}

export default PilulaStatus
