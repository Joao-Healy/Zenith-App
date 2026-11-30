import { requisitar } from './api'
import type { StatusMeta } from './metas'

export type Periodo = 7 | 30 | 90
export type Intervalo = { inicio: string; fim: string; valor: number }

export type Relatorio = {
  dias: Periodo
  registros: { atual: number; anterior: number }
  diasComRegistro: { atual: number; anterior: number }
  serieRegistros: Intervalo[]
  inicio: string
  fim: string
  metas: { id: string; nome: string; unidade: string | null; status: StatusMeta; total: number; totalAnterior: number; serie: Intervalo[] }[]
}

export const buscarRelatorio = (dias: Periodo) => requisitar<Relatorio>(`/relatorios?dias=${dias}`)
