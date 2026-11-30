import { useState } from 'react'
import type { RefObject } from 'react'
import { Button, Card, Col, Form, Row } from 'react-bootstrap'
import { formatarDia, hojeLocal } from '../services/formatos'
import type { DadosRegistro, Registro } from '../services/registros'
import Alerta from './Alerta'
import { useEnvio } from './useEnvio'

type RegistroFormProps = {
  unidade: string | null
  registro?: Registro | null
  aoSalvar: (dados: DadosRegistro) => Promise<void>
  aoCancelar: () => void
  // Campo Valor: a página foca nele ao chegar com #registrar.
  refValor?: RefObject<HTMLInputElement | null>
}

// Poucos cliques: a data já vem preenchida; basta digitar o valor e apertar Enter.
function RegistroForm({ unidade, registro, aoSalvar, aoCancelar, refValor }: RegistroFormProps) {
  const [valor, setValor] = useState(registro ? String(registro.valor) : '')
  const [data, setData] = useState(registro?.data ?? hojeLocal())
  const [observacao, setObservacao] = useState(registro?.observacao ?? '')
  const { enviar, erro, enviando } = useEnvio(async () => {
    await aoSalvar({ valor: Number(valor), data, observacao })
    setValor('')
    setObservacao('')
    refValor?.current?.focus() // pronto para o próximo registro
  })

  return (
    <Card body className="mb-5">
      <h2 className="mb-3">{registro ? `Editar registro de ${formatarDia(registro.data)}` : 'Registrar progresso'}</h2>
      <Form onSubmit={enviar}>
        <Row className="g-3 align-items-end">
          <Col xs={6} md={3}>
            <Form.Group controlId="registro-valor">
              <Form.Label>Valor{unidade && ` (${unidade})`}</Form.Label>
              <Form.Control ref={refValor} type="number" min="0.01" step="0.01" inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} required autoFocus={!!registro} />
            </Form.Group>
          </Col>
          <Col xs={6} md={3}>
            <Form.Group controlId="registro-data">
              <Form.Label>Data</Form.Label>
              <Form.Control type="date" max={hojeLocal()} value={data} onChange={(e) => setData(e.target.value)} required />
            </Form.Group>
          </Col>
          <Col md>
            <Form.Group controlId="registro-observacao">
              <Form.Label>Observação (opcional)</Form.Label>
              <Form.Control value={observacao} maxLength={200} onChange={(e) => setObservacao(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md="auto" className="d-flex gap-2">
            <Button type="submit" className="flex-fill" disabled={enviando}>
              {enviando ? 'Salvando…' : registro ? 'Salvar' : 'Registrar'}
            </Button>
            {registro && <Button variant="outline-secondary" onClick={aoCancelar}>Cancelar</Button>}
          </Col>
        </Row>
        {erro && <Alerta variante="danger" focar className="mt-3 mb-0">{erro}</Alerta>}
      </Form>
    </Card>
  )
}

export default RegistroForm
