import { createContext, useContext } from 'react'

type Aviso = {
  // Mostra uma confirmação curta ("Meta criada.") no canto da tela.
  avisar: (mensagem: string) => void
  // Conta as alterações confirmadas: quem mostra dados (a sidebar) recarrega quando muda.
  alteracoes: number
}

export const AvisoContexto = createContext<Aviso | null>(null)

export function useAviso(): Aviso {
  const aviso = useContext(AvisoContexto)
  if (!aviso) throw new Error('useAviso precisa estar dentro de <AvisoProvider>.')
  return aviso
}
