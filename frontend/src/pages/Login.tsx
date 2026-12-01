import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Alerta from '../components/Alerta'
import CampoSenha from '../components/CampoSenha'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { useEnvio } from '../components/useEnvio'
import { useAuth } from '../context/auth'

function Login() {
  const { entrar } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  // A mensagem de erro vem do back: genérica e com o aviso de bloqueio após 5 tentativas.
  const { enviar, erro, enviando } = useEnvio(() => entrar(email, senha))

  return (
    <TelaAutenticacao titulo="Entrar" subtitulo="Acesse sua conta.">
      <Form onSubmit={enviar}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>E-mail</Form.Label>
          <Form.Control type="email" autoComplete="email" placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </Form.Group>

        <CampoSenha
          id="senha"
          rotulo="Senha"
          valor={senha}
          aoMudar={setSenha}
          autoComplete="current-password"
          aoLadoDoRotulo={<Link to="/esqueci-senha" className="link-auth legenda">Esqueci minha senha</Link>}
        />

        {erro && <Alerta variante="danger" focar>{erro}</Alerta>}

        <Button type="submit" className="w-100" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Button>
      </Form>

      <p className="rodape-auth">
        Ainda não tem conta? <Link to="/cadastro" className="link-auth">Criar conta</Link>
      </p>
    </TelaAutenticacao>
  )
}

export default Login
