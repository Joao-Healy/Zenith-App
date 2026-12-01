import { Link } from 'react-router-dom'

// Marca do Zenith (montanha de três picos com estrela de 4 pontas), do Figma Make.
// A cor vem do texto em volta (currentColor), então nunca há hex aqui.
export function MarcaZenith({ tamanho = 32 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false" className="marca-zenith">
      <path d="M50,4 L52,13 L61,15 L52,17 L50,26 L48,17 L39,15 L48,13 Z" fill="currentColor" />
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50,26 L8,89" strokeWidth="3.2" />
        <path d="M50,26 L92,89" strokeWidth="3.2" />
        <path d="M50,26 L41,53 L25,89" strokeWidth="3.2" />
        <path d="M50,26 L59,53 L75,89" strokeWidth="3.2" />
        <path d="M8,89 L1,74 L8,84" strokeWidth="2.5" />
        <path d="M92,89 L99,74 L92,84" strokeWidth="2.5" />
      </g>
    </svg>
  )
}

// Logo horizontal: topo da sidebar e barra do celular.
export function LogoLateral() {
  return (
    <Link to="/" className="logo-lateral" aria-label="Zenith, ir para a visão geral">
      <MarcaZenith tamanho={28} />
      <span className="logo-palavra" aria-hidden="true">ZENITH</span>
    </Link>
  )
}

// Logo empilhado: telas de entrada (login, cadastro).
export function LogoCompleto() {
  return (
    <div className="logo-completo">
      <MarcaZenith tamanho={64} />
      <span className="logo-palavra">ZENITH</span>
    </div>
  )
}
