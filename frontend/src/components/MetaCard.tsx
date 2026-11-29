import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { formatarDia } from '../services/formatos'
import { CATEGORIAS } from '../services/metas'
import type { Meta, StatusMeta } from '../services/metas'
import ProgressoMeta from './ProgressoMeta'

const STATUS = {
  ATIVA: { rotulo: 'Ativa', cor: 'text-primary' },
  CONCLUIDA: { rotulo: 'Concluída', cor: 'text-success' },
  ARQUIVADA: { rotulo: 'Arquivada', cor: 'text-secondary' },
}

type MetaCardProps = {
  meta: Meta
  aoEditar: () => void
  aoMudarStatus: (status: StatusMeta) => void
  aoExcluir: () => void
}

function MetaCard({ meta, aoEditar, aoMudarStatus, aoExcluir }: MetaCardProps) {
  return (
    <Card body className="h-100">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div>
          <h3 className="mb-1">
            <Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link>
          </h3>
          <p className="legenda mb-0">
            {CATEGORIAS[meta.categoria]}
            {meta.prazo && ` · prazo ${formatarDia(meta.prazo)}`}
          </p>
        </div>
        <span className={`pilula ${STATUS[meta.status].cor}`}>{STATUS[meta.status].rotulo}</span>
      </div>

      <ProgressoMeta meta={meta} />

      <div className="d-flex flex-wrap gap-2 mt-3">
        <Link to={`/metas/${meta.id}`} className="btn btn-primary btn-sm">Registrar progresso</Link>
        {meta.status === 'ATIVA' ? (
          <>
            <Button size="sm" variant="outline-secondary" onClick={() => aoMudarStatus('CONCLUIDA')}>Concluir</Button>
            <Button size="sm" variant="outline-secondary" onClick={() => aoMudarStatus('ARQUIVADA')}>Arquivar</Button>
          </>
        ) : (
          <Button size="sm" variant="outline-secondary" onClick={() => aoMudarStatus('ATIVA')}>Reativar</Button>
        )}
        <Button size="sm" variant="outline-secondary" onClick={aoEditar}>Editar</Button>
        <Button size="sm" variant="outline-danger" onClick={aoExcluir}>Excluir</Button>
      </div>
    </Card>
  )
}

export default MetaCard
