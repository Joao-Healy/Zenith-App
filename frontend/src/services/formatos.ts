const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })

export const formatarNumero = (valor: number) => numero.format(valor)

export const formatarValor = (valor: number, unidade: string | null) =>
  unidade ? `${numero.format(valor)} ${unidade}` : numero.format(valor)

// "2026-11-29" -> "29/11/2026". Sem Date: evita o dia mudar por causa do fuso.
export const formatarDia = (dia: string) => dia.split('-').reverse().join('/')

// Hoje no relógio do usuário, no formato do <input type="date">.
export const hojeLocal = () => new Date().toLocaleDateString('en-CA')
