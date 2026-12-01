import { useState } from 'react'
import type { FormEvent } from 'react'
import { ErroApi, mensagemDeErro } from '../services/api'

// Comportamento comum dos formulários: bloqueia o duplo clique e mostra o erro da API.
// "status" permite tratar um caso à parte (ex.: 403 do limite do plano em amarelo).
export function useEnvio(acao: () => Promise<void>) {
  const [erro, setErro] = useState('')
  const [status, setStatus] = useState(0)
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await acao()
    } catch (e) {
      setErro(mensagemDeErro(e))
      setStatus(e instanceof ErroApi ? e.status : 0)
    } finally {
      setEnviando(false)
    }
  }

  return { enviar, erro, status, enviando }
}
