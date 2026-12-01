import { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import Alerta from './Alerta'
import { useEnvio } from './useEnvio'

type ConfirmarAcaoProps = {
  aberto: boolean
  titulo: string
  texto: string
  rotuloConfirmar: string
  aoConfirmar: () => Promise<void>
  aoCancelar: () => void
  // Chamado quando o modal termina de fechar. Se o botão que o abriu deixou de existir
  // (ex.: a linha excluída), a página usa isto para decidir onde pôr o foco.
  aoFechado?: () => void
}

// Confirmação de ação destrutiva. O foco começa em "Cancelar", a opção segura.
function ConfirmarAcao({ aberto, titulo, texto, rotuloConfirmar, aoConfirmar, aoCancelar, aoFechado }: ConfirmarAcaoProps) {
  // Quem chama limpa o item logo após confirmar, mas o modal ainda leva um instante para
  // sumir: mostra os textos da última abertura (antes aparecia "Excluir o registro de ?").
  const [textos, setTextos] = useState({ titulo, texto })
  if (aberto && (textos.titulo !== titulo || textos.texto !== texto)) setTextos({ titulo, texto })

  return (
    <Modal show={aberto} onHide={aoCancelar} onExited={aoFechado} centered aria-labelledby="confirmar-titulo">
      <Conteudo titulo={textos.titulo} texto={textos.texto} rotuloConfirmar={rotuloConfirmar} aoConfirmar={aoConfirmar} aoCancelar={aoCancelar} />
    </Modal>
  )
}

// Separado para o erro e o "enviando" começarem do zero a cada abertura.
function Conteudo({ titulo, texto, rotuloConfirmar, aoConfirmar, aoCancelar }: Omit<ConfirmarAcaoProps, 'aberto' | 'aoFechado'>) {
  const { enviar, erro, enviando } = useEnvio(aoConfirmar)

  return (
    <Form onSubmit={enviar}>
      <Modal.Header>
        <Modal.Title as="h2" id="confirmar-titulo" className="mb-0">{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">{texto}</p>
        {erro && <Alerta variante="danger" focar className="mt-3 mb-0">{erro}</Alerta>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={aoCancelar} autoFocus>Cancelar</Button>
        <Button type="submit" variant="danger" disabled={enviando}>{enviando ? 'Excluindo…' : rotuloConfirmar}</Button>
      </Modal.Footer>
    </Form>
  )
}

export default ConfirmarAcao
