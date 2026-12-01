import type { ReactNode } from 'react'
import { Button } from 'react-bootstrap'
import Alerta from './Alerta'
import Icone from './Icone'
import type { NomeIcone } from './Icone'

export function ErroCarregamento({ mensagem, aoTentar }: { mensagem: string; aoTentar: () => void }) {
  return (
    <Alerta variante="danger">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        {mensagem}
        <Button size="sm" variant="outline-secondary" onClick={aoTentar}>Tentar de novo</Button>
      </div>
    </Alerta>
  )
}

type VazioProps = { icone?: NomeIcone; titulo: string; descricao?: string; children?: ReactNode }

// Estado vazio (EmptyState do Figma): ícone, frase curta e no máximo uma ação (BRAND.md §6).
export function Vazio({ icone, titulo, descricao, children }: VazioProps) {
  return (
    <div className="vazio">
      {icone && <div className="vazio-icone"><Icone nome={icone} tamanho={18} /></div>}
      <p className="vazio-titulo">{titulo}</p>
      {descricao && <p className="vazio-descricao">{descricao}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
