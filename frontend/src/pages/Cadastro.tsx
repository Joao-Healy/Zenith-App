import { useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { ErroApi } from '../services/api'
import { salvarToken } from '../services/auth'
import { cadastrar, entrar } from '../services/usuarios'

type CadastroProps = {
  aoEntrar: () => void
}

type ErrosDeCampo = { nome?: string; email?: string; senha?: string }

// Mesmas regras do back-end, que continua sendo quem decide.
function validar(nome: string, email: string, senha: string): ErrosDeCampo {
  const erros: ErrosDeCampo = {}
  if (!nome.trim()) erros.nome = 'Informe seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) erros.email = 'Informe um e-mail válido.'
  if (senha.length < 8) erros.senha = 'A senha precisa ter pelo menos 8 caracteres.'
  return erros
}

function Cadastro({ aoEntrar }: CadastroProps) {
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
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    let contaCriada = false
    try {
      await cadastrar(nome, email, senha)
      contaCriada = true
      const { token } = await entrar(email, senha)
      salvarToken(token)
      aoEntrar()
    } catch (e) {
      // Conta criada mas o login falhou: tentar cadastrar de novo daria "e-mail já cadastrado".
      if (contaCriada) return navegar('/login')
      setErroApi(e instanceof ErroApi ? e.message : 'Erro inesperado.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaAutenticacao titulo="Criar conta">
      <Form noValidate onSubmit={enviar}>
        <Form.Group className="mb-3" controlId="nome">
          <Form.Label>Nome</Form.Label>
          <Form.Control
            autoComplete="name"
            maxLength={100}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            isInvalid={!!erros.nome}
          />
          <Form.Control.Feedback type="invalid">{erros.nome}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>E-mail</Form.Label>
          <Form.Control
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            isInvalid={!!erros.email}
          />
          <Form.Control.Feedback type="invalid">{erros.email}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="senha">
          <Form.Label>Senha</Form.Label>
          <Form.Control
            type="password"
            autoComplete="new-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            isInvalid={!!erros.senha}
          />
          <Form.Control.Feedback type="invalid">{erros.senha}</Form.Control.Feedback>
          {!erros.senha && <Form.Text>Mínimo de 8 caracteres.</Form.Text>}
        </Form.Group>

        {erroApi && <Alert variant="danger">{erroApi}</Alert>}

        <Button type="submit" className="w-100" disabled={enviando}>
          {enviando ? 'Aguarde...' : 'Cadastrar'}
        </Button>
      </Form>

      <Link to="/login" className="d-inline-block mt-3">
        Já tenho conta
      </Link>
    </TelaAutenticacao>
  )
}

export default Cadastro
