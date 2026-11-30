import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { Toast, ToastContainer } from 'react-bootstrap'
import { AvisoContexto } from './useAviso'
import Icone from './Icone'

// Só confirmações curtas aparecem aqui; erros ficam na própria tela.
export function AvisoProvider({ children }: { children: ReactNode }) {
  const [mensagem, setMensagem] = useState('')
  const [alteracoes, setAlteracoes] = useState(0)

  const avisar = useCallback((texto: string) => {
    setMensagem(texto)
    setAlteracoes((n) => n + 1)
  }, [])

  return (
    <AvisoContexto value={{ avisar, alteracoes }}>
      {children}
      {/* O Toast do react-bootstrap fixa role="alert" (interrompe o leitor de tela);
          quem anuncia é esta região "status", e o Toast fica só visual. */}
      {/* A região fica fixa (leitores ignoram regiões recém-criadas); só o texto
          dentro dela é recriado, para o mesmo aviso ser anunciado de novo. */}
      <div role="status" aria-live="polite" className="visually-hidden"><span key={alteracoes}>{mensagem}</span></div>
      <ToastContainer containerPosition="fixed" className="p-3 aviso-container" aria-hidden="true">
        {/* key: um aviso novo reinicia a contagem de 4 s, mesmo com o mesmo texto. */}
        <Toast key={alteracoes} className="aviso" show={mensagem !== ''} onClose={() => setMensagem('')} autohide delay={4000}>
          <Toast.Body className="d-flex align-items-center gap-2">
            <Icone nome="check" />
            {mensagem}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </AvisoContexto>
  )
}
