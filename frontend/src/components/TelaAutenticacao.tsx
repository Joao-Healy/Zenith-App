import type { ReactNode } from 'react'
import Icone from './Icone'
import { LogoCompleto } from './Logo'

const PONTOS = [
  'Metas, registros e relatórios num só lugar.',
  'Números reais, sem pontuação nem distração.',
  'Seus dados são só seus. Ninguém mais vê.',
]

type TelaAutenticacaoProps = {
  titulo: string
  children: ReactNode
}

// Moldura das telas de entrada: painel da marca (desktop) + formulário sem card.
function TelaAutenticacao({ titulo, children }: TelaAutenticacaoProps) {
  return (
    <div className="tela-auth d-flex">
      <aside className="painel-marca d-none d-lg-flex flex-column">
        <LogoCompleto />
        <div className="my-auto">
          <p className="painel-marca-titulo mb-4">
            A vida não é dividida em aplicativos. É uma só. E sua evolução também pode ser.
          </p>
          <ul className="list-unstyled mb-0 d-grid gap-2">
            {PONTOS.map((ponto) => (
              <li key={ponto} className="d-flex align-items-center gap-2 text-secondary">
                <Icone nome="check" />
                {ponto}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex-grow-1 d-flex align-items-center justify-content-center p-3 p-md-4">
        <div className="form-auth">
          <div className="d-lg-none mb-5"><LogoCompleto /></div>
          <h1 className="mb-4">{titulo}</h1>
          {children}
        </div>
      </main>
    </div>
  )
}

export default TelaAutenticacao
