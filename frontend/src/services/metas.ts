import { requisitar } from './api'

export const CATEGORIAS = {
  ESTUDOS: 'Estudos',
  TREINO: 'Treino',
  TRABALHO: 'Trabalho',
  SAUDE: 'Saúde',
  PRODUTIVIDADE: 'Produtividade',
  OUTRA: 'Outra',
} as const

export type Categoria = keyof typeof CATEGORIAS
export type StatusMeta = 'ATIVA' | 'CONCLUIDA' | 'ARQUIVADA'

export type DadosMeta = {
  nome: string
  categoria: Categoria
  valorAlvo: number
  unidade: string | null
  prazo: string | null
}

export type Meta = DadosMeta & {
  id: string
  status: StatusMeta
  criadoEm: string
  progresso: number
  percentual: number
}

export const listarMetas = (status?: StatusMeta) =>
  requisitar<Meta[]>(status ? `/metas?status=${status}` : '/metas')

export const obterMeta = (id: string) => requisitar<Meta>(`/metas/${id}`)

export const criarMeta = (dados: DadosMeta) =>
  requisitar<Meta>('/metas', { metodo: 'POST', corpo: dados })

export const atualizarMeta = (id: string, dados: Partial<DadosMeta & { status: StatusMeta }>) =>
  requisitar<Meta>(`/metas/${id}`, { metodo: 'PUT', corpo: dados })

export const excluirMeta = (id: string) =>
  requisitar<void>(`/metas/${id}`, { metodo: 'DELETE' })
