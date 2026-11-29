import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import TelaAutenticacao from '../components/TelaAutenticacao'
import { useEnvio } from '../components/useEnvio'
import { redefinirSenha } from '../services/usuarios'

function RedefinirSenha() {
  const token = useSearchParams()[0].get('token') ?? ''
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const { enviar, erro, enviando } = useEnvio(async () => {
    setMensagem((await redefinirSenha(token, senha)).mensagem)
  })

  return (
    <TelaAutenticacao titulo="Nova senha">
      {mensagem ? (
        <Alert variant="success">{mensagem}</Alert>
      ) : (
        <Form onSubmit={enviar}>
          <Form.Group className="mb-3" controlId="senha">
            <Form.Label>Nova senha</Form.Label>
            <Form.Control type="password" autoComplete="new-password" minLength={8} value={senha} onChange={(e) => setSenha(e.target.value)} required />
            <Form.Text>Mínimo de 8 caracteres.</Form.Text>
          </Form.Group>

          {erro && <Alert variant="danger">{erro}</Alert>}

          <Button type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Salvando...' : 'Salvar nova senha'}
          </Button>
        </Form>
      )}

      <div className="d-flex justify-content-between flex-wrap gap-2 mt-3">
        <Link to="/login">Ir para o login</Link>
        <Link to="/esqueci-senha">Pedir novo link</Link>
      </div>
    </TelaAutenticacao>
  )
}

export default RedefinirSenha
