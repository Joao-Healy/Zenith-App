import { useState } from 'react'

export type Barra = { rotulo: string; valor: number }

type GraficoBarrasProps = {
  titulo: string
  barras: Barra[]
  formatar: (valor: number) => string
}

// Toda a visualização fica neste componente: quando a biblioteca de gráficos for
// escolhida, só ele muda. Série única, por isso sem legenda (o título a nomeia).
function GraficoBarras({ titulo, barras, formatar }: GraficoBarrasProps) {
  const [ativa, setAtiva] = useState<Barra | null>(null)
  const maximo = Math.max(...barras.map((b) => b.valor), 0)

  return (
    <figure className="mb-0">
      {/* Leitura da barra sob o mouse, o toque ou o foco do teclado. */}
      <figcaption className="legenda tabular d-flex justify-content-between mb-2">
        <span aria-live="polite">{ativa ? `${ativa.rotulo}: ${formatar(ativa.valor)}` : titulo}</span>
        <span>máx. {formatar(maximo)}</span>
      </figcaption>

      {/* Até 30 barras ficam espaçadas; a mais recente em accent, as outras num tom mais fraco. */}
      <div className={`grafico ${barras.length <= 30 ? 'espacado' : ''}`} onMouseLeave={() => setAtiva(null)}>
        {barras.map((barra, i) => (
          <button
            key={barra.rotulo}
            type="button"
            className={`grafico-coluna ${i === barras.length - 1 ? 'atual' : ''}`}
            aria-label={`${barra.rotulo}: ${formatar(barra.valor)}`}
            onMouseEnter={() => setAtiva(barra)}
            onFocus={() => setAtiva(barra)}
            onBlur={() => setAtiva(null)}
            onClick={() => setAtiva(barra)}
          >
            {barra.valor > 0 && (
              <span className="grafico-barra" style={{ height: `${(barra.valor / maximo) * 100}%` }}>
                <span className="grafico-valor" aria-hidden="true">{formatar(barra.valor)}</span>
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="legenda tabular d-flex justify-content-between mt-1">
        <span>{barras[0]?.rotulo}</span>
        <span>{barras.at(-1)?.rotulo}</span>
      </div>

      <details className="mt-2">
        <summary className="legenda">Ver como tabela</summary>
        <table className="table table-sm tabular mb-0">
          <thead>
            <tr><th>Período</th><th className="text-end">Valor</th></tr>
          </thead>
          <tbody>
            {barras.map((barra) => (
              <tr key={barra.rotulo}><td>{barra.rotulo}</td><td className="text-end">{formatar(barra.valor)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

export default GraficoBarras
