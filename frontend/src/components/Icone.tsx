import type { ReactNode } from 'react'

// Ícones no traço do Figma Make (grade de 16, traço 1.4), desenhados com formas simples.
// A cor vem do texto em volta (currentColor).
const DESENHOS = {
  'visao-geral': (
    <>
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.25" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.25" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.25" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1.25" />
    </>
  ),
  metas: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <circle cx="8" cy="8" r="3.25" />
      <circle cx="8" cy="8" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  relatorios: <path d="M2 12.5l3.5-4.5 3 2.5L12 5l2 2" />,
  mais: <path d="M8 2.5v11M2.5 8h11" />,
  buscar: (
    <>
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11l3 3" />
    </>
  ),
  menu: <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />,
  sair: <path d="M6 14H3.5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1H6M10.5 5l3 3-3 3M13.5 8H6" />,
  opcoes: (
    <>
      <circle cx="3.5" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="8" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  voltar: <path d="M9.5 4L6 8l3.5 4" />,
  avancar: <path d="M6.5 4L10 8l-3.5 4" />,
  editar: <path d="M11 2.5l2.5 2.5L4.5 14H2v-2.5L11 2.5z" />,
  'seta-cima': <path d="M8 13V3M4 7l4-4 4 4" />,
  'seta-baixo': <path d="M8 3v10M4 9l4 4 4-4" />,
  igual: <path d="M3.5 6h9M3.5 10h9" />,
  check: <path d="M3 8.5l3 3 7-7" />,
  olho: (
    <>
      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  'olho-fechado': (
    <>
      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
      <path d="M3 3l10 10" />
    </>
  ),
  alerta: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 5v3.5M8 11v.01" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type NomeIcone = keyof typeof DESENHOS

type IconeProps = { nome: NomeIcone; tamanho?: number; rotulo?: string }

// Sem "rotulo" o ícone é decorativo e fica escondido dos leitores de tela.
function Icone({ nome, tamanho = 15, rotulo }: IconeProps) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={rotulo ? 'img' : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      focusable="false"
    >
      {DESENHOS[nome]}
    </svg>
  )
}

export default Icone
