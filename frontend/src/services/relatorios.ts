import { requisitar } from './api'

export type Periodo = 7 | 30 | 90
export type Intervalo = { inicio: string; fim: string; valor: number }

export type Relatorio = {
  dias: Periodo
  registros: { atual: number; anterior: number }
  diasComRegistro: { atual: number; anterior: number }
  serieRegistros: Intervalo[]
  metas: { id: string; nome: string; unidade: string | null; total: number; totalAnterior: number; serie: Intervalo[] }[]
}

export const buscarRelatorio = (dias: Periodo) => requisitar<Relatorio>(`/relatorios?dias=${dias}`)
