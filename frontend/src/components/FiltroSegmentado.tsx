type Opcao<T> = { valor: T; rotulo: string }

type FiltroSegmentadoProps<T> = {
  opcoes: readonly Opcao<T>[]
  valor: T
  aoMudar: (valor: T) => void
  rotulo: string
}

// Grupo de botões em que só um fica "pressionado" (filtro de status, período).
function FiltroSegmentado<T extends string | number>({ opcoes, valor, aoMudar, rotulo }: FiltroSegmentadoProps<T>) {
  return (
    <div role="group" aria-label={rotulo} className="filtro-segmentado">
      {opcoes.map((opcao) => (
        <button
          key={opcao.rotulo}
          type="button"
          className="filtro-opcao"
          aria-pressed={opcao.valor === valor}
          onClick={() => aoMudar(opcao.valor)}
        >
          {opcao.rotulo}
        </button>
      ))}
    </div>
  )
}

export default FiltroSegmentado
