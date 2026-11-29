import { requisitar } from './api'
import type { Meta } from './metas'

export type DashboardDados = {
  metas: { ativas: number; concluidas: number }
  registros: { ultimos7Dias: number; ultimos30Dias: number }
  diasSeguidos: number
  evolucao: Meta[]
  recentes: { id: string; metaId: string; metaNome: string; unidade: string | null; valor: number; data: string }[]
}

export const buscarDashboard = () => requisitar<DashboardDados>('/dashboard')
