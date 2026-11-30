import type { NomeIcone } from './Icone'

// Páginas do app, em dois grupos (como no Figma Make): sidebar, barra inferior e barra superior.
export const PAGINAS: { para: string; icone: NomeIcone; texto: string; grupo: 1 | 2 }[] = [
  { para: '/', icone: 'visao-geral', texto: 'Visão geral', grupo: 1 },
  { para: '/metas', icone: 'metas', texto: 'Metas', grupo: 1 },
  { para: '/relatorios', icone: 'relatorios', texto: 'Relatórios', grupo: 2 },
]

// Nome da seção atual, mostrado na barra superior ("Metas" também vale para /metas/:id).
export function nomeDaSecao(pathname: string): string {
  const atual = PAGINAS.find((p) => p.para !== '/' && pathname.startsWith(p.para))
  return atual?.texto ?? 'Visão geral'
}
