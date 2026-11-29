import { useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { ErroApi } from '../services/api'
import { salvarToken } from '../services/auth'
import { entrar } from '../services/usuarios'

type LoginProps = {
  aoEntrar: () => void
}

function Login({ aoEntrar }: LoginProps) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErro('')
    setEnviando(true)

    try {
      const { token } = await entrar(email, senha)
      salvarToken(token)
      aoEntrar()
    } catch (e) {
      setErro(e instanceof ErroApi ? e.message : 'Erro inesperado.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaAutenticacao titulo="Entrar">
      <Form onSubmit={enviar}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>E-mail</Form.Label>
          <Form.Control
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="senha">
          <Form.Label>Senha</Form.Label>
          <Form.Control
            type="password"
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </Form.Group>

        {erro && <Alert variant="danger">{erro}</Alert>}

        <Button type="submit" className="w-100" disabled={enviando}>
          {enviando ? 'Aguarde...' : 'Entrar'}
        </Button>
      </Form>

      <Link to="/cadastro" className="d-inline-block mt-3">
        Criar uma conta
      </Link>
    </TelaAutenticacao>
  )
}

export default Login
