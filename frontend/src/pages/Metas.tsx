import { useCallback, useState } from 'react'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'
import { Carregando, ErroCarregamento, Vazio } from '../components/Estados'
import MetaCard from '../components/MetaCard'
import MetaForm from '../components/MetaForm'
import { useDados } from '../components/useDados'
import { mensagemDeErro } from '../services/api'
import { atualizarMeta, criarMeta, excluirMeta, listarMetas } from '../services/metas'
import type { DadosMeta, Meta, StatusMeta } from '../services/metas'

const FILTROS = [
  { valor: 'ATIVA', rotulo: 'Ativas' },
  { valor: 'CONCLUIDA', rotulo: 'Concluídas' },
  { valor: 'ARQUIVADA', rotulo: 'Arquivadas' },
  { valor: '', rotulo: 'Todas' },
] as const

function Metas() {
  const [filtro, setFiltro] = useState<StatusMeta | ''>('ATIVA')
  const carregar = useCallback(() => listarMetas(filtro || undefined), [filtro])
  const { dados: metas, erro, carregando, recarregar } = useDados(carregar)
  // null: formulário fechado; 'nova': criando; uma meta: editando.
  const [formulario, setFormulario] = useState<Meta | 'nova' | null>(null)
  const [erroAcao, setErroAcao] = useState('')
  const emEdicao = formulario === 'nova' ? null : formulario

  async function salvar(dados: DadosMeta) {
    if (emEdicao) await atualizarMeta(emEdicao.id, dados)
    else await criarMeta(dados)
    setFormulario(null)
    if (!emEdicao) setFiltro('ATIVA') // a meta nova aparece na hora
    recarregar()
  }

  async function executar(acao: () => Promise<unknown>) {
    setErroAcao('')
    try {
      await acao()
      recarregar()
    } catch (e) {
      setErroAcao(mensagemDeErro(e))
    }
  }

  function excluir(meta: Meta) {
    if (!window.confirm(`Excluir a meta "${meta.nome}"? Os registros dela também serão apagados.`)) return
    if (emEdicao?.id === meta.id) setFormulario(null)
    executar(() => excluirMeta(meta.id))
  }

  return (
    <main>
      <Container className="pagina">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <h1 className="mb-0">Metas</h1>
          <div className="d-flex gap-2">
            <Form.Select aria-label="Filtrar metas por status" value={filtro} onChange={(e) => setFiltro(e.target.value as StatusMeta | '')}>
              {FILTROS.map((f) => <option key={f.rotulo} value={f.valor}>{f.rotulo}</option>)}
            </Form.Select>
            <Button className="text-nowrap" onClick={() => setFormulario('nova')}>Nova meta</Button>
          </div>
        </div>

        {formulario && (
          <MetaForm key={emEdicao?.id ?? 'nova'} meta={emEdicao} aoSalvar={salvar} aoCancelar={() => setFormulario(null)} />
        )}

        {erroAcao && <Alert variant="danger" dismissible onClose={() => setErroAcao('')}>{erroAcao}</Alert>}
        {carregando && <Carregando />}
        {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}

        {metas?.length === 0 && !formulario && (
          <Vazio texto={filtro === 'ATIVA' || filtro === '' ? 'Você ainda não tem metas ativas.' : 'Nenhuma meta neste filtro.'}>
            <Button onClick={() => setFormulario('nova')}>Criar meta</Button>
          </Vazio>
        )}

        <Row className="g-3">
          {metas?.map((meta) => (
            <Col key={meta.id} md={6}>
              <MetaCard
                meta={meta}
                aoEditar={() => {
                  setFormulario(meta)
                  window.scrollTo({ top: 0 })
                }}
                aoMudarStatus={(status) => executar(() => atualizarMeta(meta.id, { status }))}
                aoExcluir={() => excluir(meta)}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </main>
  )
}

export default Metas
