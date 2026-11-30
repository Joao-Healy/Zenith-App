import type { ReactNode } from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { formatarDia, formatarNumero, formatarValor } from '../services/formatos'
import type { Meta } from '../services/metas'
import BarraProgresso from './BarraProgresso'
import Icone from './Icone'
import PilulaCategoria from './PilulaCategoria'
import PilulaStatus from './PilulaStatus'

type CartaoMetaProps = {
  meta: Meta
  aoEditar: () => void
  // Menu "⋯" com Concluir/Arquivar/Reativar/Excluir.
  menu: ReactNode
}

// Card de meta da página Metas (Figma Make). Só o nome é link: o card inteiro não é
// clicável, para não aninhar botões dentro de um link.
function CartaoMeta({ meta, aoEditar, menu }: CartaoMetaProps) {
  const concluida = meta.status === 'CONCLUIDA'

  return (
    <Card className="cartao-meta h-100">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div className="min-w-0">
          <div className="d-flex flex-wrap gap-1 mb-2">
            <PilulaCategoria categoria={meta.categoria} />
            {meta.status !== 'ATIVA' && <PilulaStatus status={meta.status} />}
          </div>
          <h3 className="nome-cartao mb-0">
            <Link to={`/metas/${meta.id}`} className="link-meta">{meta.nome}</Link>
          </h3>
        </div>
        <span className={`valor-destaque ${concluida ? 'text-success' : ''}`}>{meta.percentual}%</span>
      </div>

      <BarraProgresso meta={meta} variante="media" />

      <div className="d-flex flex-wrap justify-content-between gap-2 mt-3 legenda tabular">
        <span>{formatarNumero(meta.progresso)} / {formatarValor(meta.valorAlvo, meta.unidade)}</span>
        {meta.prazo && <span>Prazo: {formatarDia(meta.prazo)}</span>}
      </div>

      <div className="cartao-meta-rodape">
        <Link to={`/metas/${meta.id}#registrar`} className="btn btn-fantasma btn-sm" aria-label={`Registrar progresso em ${meta.nome}`}>
          Registrar progresso
        </Link>
        <button type="button" className="btn btn-fantasma btn-sm" aria-label={`Editar ${meta.nome}`} onClick={aoEditar}>
          <Icone nome="editar" tamanho={13} />
        </button>
        <div className="ms-auto">{menu}</div>
      </div>
    </Card>
  )
}

export default CartaoMeta
