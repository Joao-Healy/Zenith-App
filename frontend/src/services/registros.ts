import { requisitar } from './api'

export type DadosRegistro = { valor: number; data: string; observacao: string }

export type Registro = { id: string; metaId: string; valor: number; data: string; observacao: string | null }

const base = (metaId: string) => `/metas/${encodeURIComponent(metaId)}/registros`

export const listarRegistros = (metaId: string) => requisitar<Registro[]>(base(metaId))

export const criarRegistro = (metaId: string, dados: DadosRegistro) =>
  requisitar<Registro>(base(metaId), { metodo: 'POST', corpo: dados })

export const atualizarRegistro = (metaId: string, id: string, dados: DadosRegistro) =>
  requisitar<Registro>(`${base(metaId)}/${id}`, { metodo: 'PUT', corpo: dados })

export const excluirRegistro = (metaId: string, id: string) =>
  requisitar<void>(`${base(metaId)}/${id}`, { metodo: 'DELETE' })
