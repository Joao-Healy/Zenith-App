import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { useEnvio } from '../components/useEnvio'
import { pedirRedefinicao } from '../services/usuarios'

function EsqueciSenha() {
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')
  const { enviar, erro, enviando } = useEnvio(async () => {
    setMensagem((await pedirRedefinicao(email)).mensagem)
  })

  return (
    <TelaAutenticacao titulo="Redefinir senha">
      {mensagem ? (
        <Alert variant="success">{mensagem}</Alert>
      ) : (
        <Form onSubmit={enviar}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>E-mail da conta</Form.Label>
            <Form.Control type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>

          {erro && <Alert variant="danger">{erro}</Alert>}

          <Button type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Enviar link'}
          </Button>
        </Form>
      )}

      <Link to="/login" className="d-inline-block mt-3">Voltar ao login</Link>
    </TelaAutenticacao>
  )
}

export default EsqueciSenha
