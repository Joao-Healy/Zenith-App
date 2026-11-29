import { useState } from 'react'
import type { FormEvent } from 'react'
import { mensagemDeErro } from '../services/api'

// Comportamento comum dos formulários: bloqueia o duplo clique e mostra o erro da API.
export function useEnvio(acao: () => Promise<void>) {
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await acao()
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setEnviando(false)
    }
  }

  return { enviar, erro, enviando }
}
