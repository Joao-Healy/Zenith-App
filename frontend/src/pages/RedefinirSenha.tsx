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
    <TelaAutenticacao titulo="Nova senha" subtitulo="Mínimo de 8 caracteres.">
      {mensagem ? (
        <Alerta variante="success" focar>{mensagem}</Alerta>
      ) : (
        <Form onSubmit={enviar}>
          <CampoSenha id="senha" rotulo="Nova senha" valor={senha} aoMudar={setSenha} autoComplete="new-password" />

          {erro && <Alerta variante="danger" focar>{erro}</Alerta>}

          <Button type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Salvando…' : 'Salvar nova senha'}
          </Button>
        </Form>
      )}

      <p className="rodape-auth">
        <Link to="/login" className="link-auth">Voltar ao login</Link> · <Link to="/esqueci-senha" className="link-auth">Pedir novo link</Link>
      </p>
    </TelaAutenticacao>
  )
}

export default RedefinirSenha
