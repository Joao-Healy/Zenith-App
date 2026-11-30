import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import Alerta from '../components/Alerta'
import CampoSenha from '../components/CampoSenha'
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
        <Alerta variante="success" focar>{mensagem}</Alerta>
      ) : (
        <Form onSubmit={enviar}>
          <CampoSenha id="senha" rotulo="Nova senha" valor={senha} aoMudar={setSenha} autoComplete="new-password" ajuda="Mínimo de 8 caracteres." />

          {erro && <Alerta variante="danger" focar>{erro}</Alerta>}

          <Button type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Salvando…' : 'Salvar nova senha'}
          </Button>
        </Form>
      )}

      <div className="d-flex justify-content-between flex-wrap gap-2 mt-4">
        <Link to="/login">Voltar ao login</Link>
        <Link to="/esqueci-senha">Pedir novo link</Link>
      </div>
    </TelaAutenticacao>
  )
}

export default RedefinirSenha
