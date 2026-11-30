import type { Intervalo } from '../services/relatorios'

const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

// "2026-11-30" -> dia da semana (0 = domingo), sem passar pelo fuso horário.
function diaDaSemana(dia: string) {
  const [ano, mes, d] = dia.split('-').map(Number)
  return new Date(ano, mes - 1, d).getDay()
}

// Sete barras diárias (MiniWeekBars do Figma). Hoje em accent, os outros dias num tom
// mais fraco. Como no GraficoBarras, toda a visualização fica isolada aqui.
function MiniSemana({ serie }: { serie: Intervalo[] }) {
  const maximo = Math.max(...serie.map((d) => d.valor), 1)
  const descricao = serie.map((d) => `${NOMES[diaDaSemana(d.inicio)]}: ${d.valor}`).join(', ')

  return (
    <div className="mini-semana" role="img" aria-label={`Registros por dia nesta semana. ${descricao}.`}>
      {serie.map((d, i) => {
        const hoje = i === serie.length - 1
        return (
          <div key={d.inicio} className="mini-semana-dia">
            <span
              className={`mini-semana-barra ${hoje ? 'hoje' : ''} ${d.valor === 0 ? 'vazia' : ''}`}
              style={{ height: `${(d.valor / maximo) * 100}%` }}
            />
            <span className={`mini-semana-letra ${hoje ? 'hoje' : ''}`}>{INICIAIS[diaDaSemana(d.inicio)]}</span>
          </div>
        )
      })}
    </div>
  )
}

export default MiniSemana
