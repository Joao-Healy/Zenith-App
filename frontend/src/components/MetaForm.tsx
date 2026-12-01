import { useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { CATEGORIAS } from '../services/metas'
import type { Categoria, DadosMeta, Meta } from '../services/metas'
import Alerta from './Alerta'
import { useEnvio } from './useEnvio'

type MetaFormProps = {
  meta?: Meta | null
  aoSalvar: (dados: DadosMeta) => Promise<void>
  aoCancelar: () => void
}

// Fica dentro de ModalFormulario; o modal monta o formulário de novo a cada abertura.
function MetaForm({ meta, aoSalvar, aoCancelar }: MetaFormProps) {
  const [nome, setNome] = useState(meta?.nome ?? '')
  const [categoria, setCategoria] = useState<Categoria>(meta?.categoria ?? 'ESTUDOS')
  const [valorAlvo, setValorAlvo] = useState(meta ? String(meta.valorAlvo) : '')
  const [unidade, setUnidade] = useState(meta?.unidade ?? '')
  const [prazo, setPrazo] = useState(meta?.prazo ?? '')
  const { enviar, erro, status, enviando } = useEnvio(() =>
    aoSalvar({ nome, categoria, valorAlvo: Number(valorAlvo), unidade: unidade || null, prazo: prazo || null }),
  )

  return (
    <Form onSubmit={enviar}>
      <Row className="g-3">
        <Col xs={12}>
          <Form.Group controlId="meta-nome">
            <Form.Label>Nome</Form.Label>
            <Form.Control value={nome} maxLength={100} placeholder="Ex.: Correr 50 km no mês" onChange={(e) => setNome(e.target.value)} required autoFocus />
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="meta-categoria">
            <Form.Label>Categoria</Form.Label>
            <Form.Select value={categoria} onChange={(e) => setCategoria(e.target.value as Categoria)}>
              {Object.entries(CATEGORIAS).map(([valor, rotulo]) => (
                <option key={valor} value={valor}>{rotulo}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="meta-prazo">
            <Form.Label>Prazo (opcional)</Form.Label>
            <Form.Control type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} />
          </Form.Group>
        </Col>
        <Col xs={6}>
          <Form.Group controlId="meta-valor">
            <Form.Label>Valor-alvo</Form.Label>
            <Form.Control type="number" min="0.01" step="0.01" inputMode="decimal" value={valorAlvo} onChange={(e) => setValorAlvo(e.target.value)} aria-describedby="meta-valor-ajuda" required />
            <Form.Text id="meta-valor-ajuda">Quanto você quer atingir. Ex.: 50</Form.Text>
          </Form.Group>
        </Col>
        <Col xs={6}>
          <Form.Group controlId="meta-unidade">
            <Form.Label>Unidade (opcional)</Form.Label>
            <Form.Control value={unidade} maxLength={20} placeholder="km, horas, páginas" onChange={(e) => setUnidade(e.target.value)} />
          </Form.Group>
        </Col>
      </Row>

      {/* 403 = limite de metas ativas do plano: alerta amarelo com a mensagem do back. */}
      {erro && <Alerta variante={status === 403 ? 'warning' : 'danger'} focar className="mt-3 mb-0">{erro}</Alerta>}

      <div className="d-flex flex-wrap gap-2 mt-4">
        <Button type="submit" disabled={enviando}>
          {enviando ? 'Salvando…' : meta ? 'Salvar alterações' : 'Criar meta'}
        </Button>
        <Button variant="outline-secondary" onClick={aoCancelar}>Cancelar</Button>
      </div>
    </Form>
  )
}

export default MetaForm
