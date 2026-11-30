import type { ReactNode } from 'react'
import { Modal } from 'react-bootstrap'

type ModalFormularioProps = { titulo: string; aberto: boolean; aoFechar: () => void; children: ReactNode }

// Formulário em modal; ocupa a tela toda no celular. O 1º campo usa autoFocus.
function ModalFormulario({ titulo, aberto, aoFechar, children }: ModalFormularioProps) {
  return (
    <Modal show={aberto} onHide={aoFechar} fullscreen="sm-down" centered aria-labelledby="modal-formulario-titulo">
      <Modal.Header closeButton closeLabel="Fechar">
        <Modal.Title as="h2" id="modal-formulario-titulo" className="mb-0">{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{children}</Modal.Body>
    </Modal>
  )
}

export default ModalFormulario
