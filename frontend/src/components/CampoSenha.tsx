import { useState } from 'react'
import type { ReactNode } from 'react'
import { Form } from 'react-bootstrap'
import Icone from './Icone'

type CampoSenhaProps = {
  id: string
  rotulo: string
  valor: string
  aoMudar: (valor: string) => void
  autoComplete: 'current-password' | 'new-password'
  erro?: string
  ajuda?: string
  placeholder?: string
  // Conteúdo à direita do rótulo (ex.: link "Esqueci minha senha" no login).
  aoLadoDoRotulo?: ReactNode
}

// Campo de senha com botão "Mostrar"/"Ocultar" dentro dele.
function CampoSenha({ id, rotulo, valor, aoMudar, autoComplete, erro, ajuda, placeholder, aoLadoDoRotulo }: CampoSenhaProps) {
  const [visivel, setVisivel] = useState(false)
  const idDescricao = erro ? `${id}-erro` : ajuda ? `${id}-ajuda` : undefined

  return (
    <Form.Group className="mb-3" controlId={id}>
      <div className="d-flex justify-content-between align-items-baseline gap-2">
        <Form.Label>{rotulo}</Form.Label>
        {aoLadoDoRotulo}
      </div>
      <div className="campo-senha">
        <Form.Control
          type={visivel ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={valor}
          placeholder={placeholder}
          onChange={(e) => aoMudar(e.target.value)}
          isInvalid={!!erro}
          aria-invalid={!!erro}
          aria-describedby={idDescricao}
          required
        />
        <button type="button" className="campo-senha-botao" aria-pressed={visivel} onClick={() => setVisivel((v) => !v)}>
          <Icone nome={visivel ? 'olho-fechado' : 'olho'} />
          {visivel ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
      {erro && <div id={`${id}-erro`} className="invalid-feedback d-block">{erro}</div>}
      {!erro && ajuda && <Form.Text id={`${id}-ajuda`}>{ajuda}</Form.Text>}
    </Form.Group>
  )
}

export default CampoSenha
