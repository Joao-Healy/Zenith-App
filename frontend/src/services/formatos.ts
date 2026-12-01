const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })

export const formatarNumero = (valor: number) => numero.format(valor)

export const formatarValor = (valor: number, unidade: string | null) =>
  unidade ? `${numero.format(valor)} ${unidade}` : numero.format(valor)

// "2026-11-29" -> "29/11/2026". Sem Date: evita o dia mudar por causa do fuso.
export const formatarDia = (dia: string) => dia.split('-').reverse().join('/')

// "Hoje" no mesmo fuso que a API usa (backend/src/config/regras.ts, FUSO_HORARIO), no
// formato do <input type="date">. Com o fuso do navegador, quem está à frente de Brasília
// recebia a data de amanhã e a API recusava: "A data não pode ser futura." (400).
export const hojeLocal = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })

// "Domingo, 30 de novembro" (data de hoje no navegador).
export function hojePorExtenso() {
  const texto = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// Variação em % arredondada; null quando não há período anterior para comparar.
export function variacaoPercentual(atual: number, anterior: number): number | null {
  if (anterior === 0) return null
  return Math.round(((atual - anterior) / anterior) * 100)
}

// Comparação com o período anterior, em texto (não depende de cor).
export function comparar(atual: number, anterior: number) {
  const variacao = variacaoPercentual(atual, anterior)
  if (variacao === null) return 'sem dados no período anterior'
  if (variacao === 0) return 'igual ao período anterior'
  return `${Math.abs(variacao)}% ${variacao > 0 ? 'acima' : 'abaixo'} do período anterior`
}

// "1 registro", "3 registros".
export const plural = (quantidade: number, singular: string, pluralTexto: string) =>
  `${quantidade} ${quantidade === 1 ? singular : pluralTexto}`

// "Bom dia" / "Boa tarde" / "Boa noite" pela hora do navegador.
export function saudacao() {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  return hora < 18 ? 'Boa tarde' : 'Boa noite'
}

// Diferença em dias entre duas datas "AAAA-MM-DD" (sem fuso: as duas viram meia-noite UTC).
const emDias = (dia: string) => Date.parse(`${dia}T00:00:00Z`) / 86_400_000

// "Hoje", "Ontem", "há 3 dias"; depois de uma semana, a data.
export function formatarDiaRelativo(dia: string) {
  const dias = Math.round(emDias(hojeLocal()) - emDias(dia))
  if (dias <= 0) return 'Hoje'
  if (dias === 1) return 'Ontem'
  return dias < 7 ? `há ${dias} dias` : formatarDia(dia)
}

// Variação curta para rótulos: "+18%", "−5%", "=" ou "" sem período anterior.
export function variacaoCurta(atual: number, anterior: number) {
  const variacao = variacaoPercentual(atual, anterior)
  if (variacao === null) return ''
  if (variacao === 0) return '='
  return variacao > 0 ? `+${variacao}%` : `−${Math.abs(variacao)}%`
}
