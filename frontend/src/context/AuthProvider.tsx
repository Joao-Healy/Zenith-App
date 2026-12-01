import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { definirAoSessaoExpirar } from '../services/api'
import { lerToken, limparToken, salvarToken } from '../services/auth'
import * as usuarios from '../services/usuarios'
import { AuthContexto } from './auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [logado, setLogado] = useState(() => lerToken() !== null)

  const sair = useCallback(() => {
    limparToken()
    setLogado(false)
  }, [])

  const entrar = useCallback(async (email: string, senha: string) => {
    const { token } = await usuarios.entrar(email, senha)
    salvarToken(token)
    setLogado(true)
  }, [])

  // Token expirado ou inválido: volta para o login.
  useEffect(() => {
    definirAoSessaoExpirar(sair)
    return () => definirAoSessaoExpirar(null)
  }, [sair])

  return <AuthContexto value={{ logado, entrar, sair }}>{children}</AuthContexto>
}
