import { requisitar } from './api'

type Mensagem = { mensagem: string }

export const cadastrar = (nome: string, email: string, senha: string) =>
  requisitar('/usuarios', { metodo: 'POST', corpo: { nome, email, senha } })

export const entrar = (email: string, senha: string) =>
  requisitar<{ token: string }>('/login', { metodo: 'POST', corpo: { email, senha } })

export const pedirRedefinicao = (email: string) =>
  requisitar<Mensagem>('/senha/esqueci', { metodo: 'POST', corpo: { email } })

export const redefinirSenha = (token: string, senha: string) =>
  requisitar<Mensagem>('/senha/redefinir', { metodo: 'POST', corpo: { token, senha } })
