import { createContext, useContext } from 'react'

type Auth = {
  logado: boolean
  entrar: (email: string, senha: string) => Promise<void>
  sair: () => void
}

export const AuthContexto = createContext<Auth | null>(null)

// "Context" do React: entrega a sessão a qualquer tela sem passar por props.
export function useAuth(): Auth {
  const auth = useContext(AuthContexto)
  if (!auth) throw new Error('useAuth precisa estar dentro de <AuthProvider>.')
  return auth
}
