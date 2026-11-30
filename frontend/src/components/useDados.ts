import { useCallback, useEffect, useState } from 'react'
import { mensagemDeErro } from '../services/api'

// Resultado guardado junto com a função que o gerou: se a tela troca de
// filtro (outro "carregar"), o resultado antigo deixa de valer e volta o "carregando".
type Resultado<T> = { fonte: () => Promise<T>; dados: T | null; erro: string }

// Busca dados da API e expõe os três estados que toda tela precisa.
// "carregar" precisa ser estável (função de módulo ou useCallback).
export function useDados<T>(carregar: () => Promise<T>) {
  const [resultado, setResultado] = useState<Resultado<T> | null>(null)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    let atual = true // ignora a resposta se a tela já mudou
    carregar()
      .then((dados) => atual && setResultado({ fonte: carregar, dados, erro: '' }))
      .catch((e) => atual && setResultado({ fonte: carregar, dados: null, erro: mensagemDeErro(e) }))
    return () => {
      atual = false
    }
  }, [carregar, versao])

  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  // "recarregar" mantém o resultado atual na tela até chegar o novo (sem piscar).
  const vigente = resultado?.fonte === carregar ? resultado : null
  return { dados: vigente?.dados ?? null, erro: vigente?.erro ?? '', carregando: vigente === null, recarregar }
}
