import { useCallback, useEffect, useState } from 'react'
import { mensagemDeErro } from '../services/api'

// Busca dados da API e expõe os três estados que toda tela precisa.
// "carregar" precisa ser estável (função de módulo ou useCallback).
export function useDados<T>(carregar: () => Promise<T>) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState('')
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    let atual = true // ignora a resposta se a tela já mudou
    carregar()
      .then((resposta) => {
        if (!atual) return
        setDados(resposta)
        setErro('')
      })
      .catch((e) => atual && setErro(mensagemDeErro(e)))
    return () => {
      atual = false
    }
  }, [carregar, versao])

  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  return { dados, erro, carregando: dados === null && !erro, recarregar }
}
