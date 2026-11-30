const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })

export const formatarNumero = (valor: number) => numero.format(valor)

export const formatarValor = (valor: number, unidade: string | null) =>
  unidade ? `${numero.format(valor)} ${unidade}` : numero.format(valor)

// "2026-11-29" -> "29/11/2026". Sem Date: evita o dia mudar por causa do fuso.
export const formatarDia = (dia: string) => dia.split('-').reverse().join('/')

// Hoje no relógio do usuário, no formato do <input type="date">.
export const hojeLocal = () => new Date().toLocaleDateString('en-CA')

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
