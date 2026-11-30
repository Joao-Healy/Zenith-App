import { useState } from 'react'
import type { FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Button, Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import Alerta from '../components/Alerta'
import CampoSenha from '../components/CampoSenha'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { mensagemDeErro } from '../services/api'
import { useAuth } from '../context/auth'
import { cadastrar } from '../services/usuarios'

type ErrosDeCampo = { nome?: string; email?: string; senha?: string }

// Mesmas regras do back-end, que continua sendo quem decide.
function validar(nome: string, email: string, senha: string): ErrosDeCampo {
  const erros: ErrosDeCampo = {}
  if (!nome.trim()) erros.nome = 'Informe seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) erros.email = 'Informe um e-mail válido.'
  if (senha.length < 8) erros.senha = 'A senha precisa ter pelo menos 8 caracteres.'
  return erros
}

function Cadastro() {
  const { entrar } = useAuth()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState<ErrosDeCampo>({})
  const [erroApi, setErroApi] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroApi('')

    const encontrados = validar(nome, email, senha)
    // flushSync: aplica aria-invalid/erro na tela ANTES do foco, para o leitor de tela anunciar o erro.
    flushSync(() => setErros(encontrados))
    const campos = Object.keys(encontrados)
    if (campos.length > 0) {
      document.getElementById(campos[0])?.focus() // leva ao 1º campo com erro
      return
    }

    setEnviando(true)
    let contaCriada = false
    try {
      await cadastrar(nome, email, senha)
      contaCriada = true
      await entrar(email, senha) // com a sessão, a rota leva para /metas?nova=1
    } catch (e) {
      // Conta criada mas o login falhou: tentar cadastrar de novo daria "e-mail já cadastrado".
      if (contaCriada) return navegar('/login')
      setErroApi(mensagemDeErro(e))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaAutenticacao titulo="Crie sua conta" subtitulo="Plano gratuito · Sem cartão">
      <Form noValidate onSubmit={enviar}>
        <Form.Group className="mb-3" controlId="nome">
          <Form.Label>Nome completo</Form.Label>
          <Form.Control
            autoComplete="name"
            placeholder="Seu nome"
            maxLength={100}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            isInvalid={!!erros.nome}
            aria-invalid={!!erros.nome}
            aria-describedby={erros.nome ? 'nome-erro' : undefined}
            autoFocus
          />
          <Form.Control.Feedback id="nome-erro" type="invalid">{erros.nome}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>E-mail</Form.Label>
          <Form.Control
            type="email"
            autoComplete="email"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            isInvalid={!!erros.email}
            aria-invalid={!!erros.email}
            aria-describedby={erros.email ? 'email-erro' : undefined}
          />
          <Form.Control.Feedback id="email-erro" type="invalid">{erros.email}</Form.Control.Feedback>
        </Form.Group>

        <CampoSenha
          id="senha"
          rotulo="Senha"
          valor={senha}
          aoMudar={setSenha}
          autoComplete="new-password"
          erro={erros.senha}
          placeholder="Mín. de 8 caracteres"
        />

        {/* Resumo dos erros de campo (o foco já foi para o 1º campo com erro). */}
        {Object.keys(erros).length > 0 && <Alerta variante="danger" className="alerta-compacto">Corrija os campos acima para continuar.</Alerta>}
        {erroApi && <Alerta variante="danger" focar>{erroApi}</Alerta>}

        <Button type="submit" className="w-100" disabled={enviando}>
          {enviando ? 'Criando conta…' : 'Criar conta'}
        </Button>
        <p className="legenda text-center mt-2 mb-0">Depois você cria sua primeira meta. Leva menos de um minuto.</p>
      </Form>

      <p className="rodape-auth">
        Já tem uma conta? <Link to="/login" className="link-auth">Entrar</Link>
      </p>
    </TelaAutenticacao>
  )
}

export default Cadastro
