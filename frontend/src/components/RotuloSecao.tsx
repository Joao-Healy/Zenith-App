import type { ReactNode } from 'react'

type RotuloSecaoProps = { children: ReactNode; id?: string; nivel?: 2 | 3 }

// Título pequeno no topo de um card ("Metas ativas", "Nesta semana"). Continua sendo um
// heading para o leitor de tela; só o visual é discreto.
function RotuloSecao({ children, id, nivel = 2 }: RotuloSecaoProps) {
  const Titulo = nivel === 2 ? 'h2' : 'h3'
  return <Titulo id={id} className="rotulo-secao">{children}</Titulo>
}

export default RotuloSecao
