import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Alerta from '../components/Alerta'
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
    <TelaAutenticacao
      titulo="Redefinir senha"
      subtitulo="Informe o e-mail da conta. Se ele estiver cadastrado, enviaremos um link para criar uma nova senha."
    >
      {mensagem ? (
        <Alerta variante="success" focar>{mensagem}</Alerta>
      ) : (
        <Form onSubmit={enviar}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>E-mail</Form.Label>
            <Form.Control type="email" autoComplete="email" placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
          </Form.Group>

          {erro && <Alerta variante="danger" focar>{erro}</Alerta>}

          <Button type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar link'}
          </Button>
        </Form>
      )}

      <p className="rodape-auth"><Link to="/login" className="link-auth">Voltar ao login</Link></p>
    </TelaAutenticacao>
  )
}

export default EsqueciSenha
