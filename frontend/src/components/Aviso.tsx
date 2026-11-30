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
      <ToastContainer position="bottom-end" containerPosition="fixed" className="p-3">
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
