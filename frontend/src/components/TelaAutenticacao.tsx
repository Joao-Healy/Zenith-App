import type { ReactNode } from 'react'
import Icone from './Icone'
import { LogoCompleto } from './Logo'

const PONTOS = [
  'Metas e registros de progresso num só lugar',
  'Consistência e evolução calculadas a partir dos seus registros',
  'Relatórios por período, comparados ao anterior',
  'Seus dados são só seus',
]

type TelaAutenticacaoProps = {
  titulo: string
  subtitulo?: ReactNode
  children: ReactNode
}

// Moldura das telas de entrada (Figma Make): painel da marca de 400px (desktop) + formulário.
function TelaAutenticacao({ titulo, subtitulo, children }: TelaAutenticacaoProps) {
  return (
    <div className="tela-auth d-flex">
      <aside className="painel-marca d-none d-lg-flex flex-column justify-content-between">
        <LogoCompleto />
        <div>
          <p className="painel-marca-titulo mb-3">Seu sistema de evolução pessoal.</p>
          <p className="text-secondary mb-4">
            Metas, registros e relatórios reunidos num espaço preciso, feito para a evolução de longo prazo.
          </p>
          <ul className="list-unstyled mb-0 d-grid gap-2">
            {PONTOS.map((ponto) => (
              <li key={ponto} className="d-flex align-items-start gap-2 legenda fw-normal">
                <span className="caixa-check" aria-hidden="true"><Icone nome="check" tamanho={11} /></span>
                {ponto}
              </li>
            ))}
          </ul>
        </div>
        <p className="legenda fw-normal mb-0">© 2026 Zenith</p>
      </aside>

      <main className="flex-grow-1 d-flex align-items-center justify-content-center px-4 py-5">
        <div className="form-auth">
          <div className="d-lg-none mb-5"><LogoCompleto /></div>
          <h1 className="mb-1">{titulo}</h1>
          {subtitulo && <p className="text-secondary mb-0">{subtitulo}</p>}
          <div className="mt-4 pt-2">{children}</div>
        </div>
      </main>
    </div>
  )
}

export default TelaAutenticacao
