import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { useEnvio } from '../components/useEnvio'
import { useAuth } from '../context/auth'

function Login() {
  const { entrar } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const { enviar, erro, enviando } = useEnvio(() => entrar(email, senha))

  return (
    <TelaAutenticacao titulo="Entrar">
      <Form onSubmit={enviar}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>E-mail</Form.Label>
          <Form.Control type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="senha">
          <Form.Label>Senha</Form.Label>
          <Form.Control type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </Form.Group>

        {erro && <Alert variant="danger">{erro}</Alert>}

        <Button type="submit" className="w-100" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </Button>
      </Form>

      <div className="d-flex justify-content-between flex-wrap gap-2 mt-3">
        <Link to="/cadastro">Criar conta</Link>
        <Link to="/esqueci-senha">Esqueci minha senha</Link>
      </div>
    </TelaAutenticacao>
  )
}

export default Login
