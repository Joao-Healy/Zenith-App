import type { ReactNode } from 'react'

// Propriedades de um "documento": rótulo à esquerda, valor à direita.
function BlocoPropriedades({ itens }: { itens: { rotulo: string; valor: ReactNode }[] }) {
  return (
    <dl className="propriedades">
      {itens.map((item) => (
        <div key={item.rotulo} className="propriedade">
          <dt>{item.rotulo}</dt>
          <dd>{item.valor}</dd>
        </div>
      ))}
    </dl>
  )
}

export default BlocoPropriedades
