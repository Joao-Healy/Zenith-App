type EsqueletoProps = { linhas?: number; altura?: number }

// Blocos cinza no lugar do conteúdo que está chegando (mesma forma, sem spinner solto).
function Esqueleto({ linhas = 3, altura = 16 }: EsqueletoProps) {
  return (
    <div role="status" className="d-grid gap-2">
      <span className="visually-hidden">Carregando…</span>
      {Array.from({ length: linhas }, (_, i) => (
        <div key={i} className="esqueleto" style={{ height: altura }} />
      ))}
    </div>
  )
}

export default Esqueleto
