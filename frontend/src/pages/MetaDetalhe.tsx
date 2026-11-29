import { useCallback, useState } from 'react'
import { Alert, Button, Card, Container, Table } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { Carregando, ErroCarregamento, Vazio } from '../components/Estados'
import ProgressoMeta from '../components/ProgressoMeta'
import RegistroForm from '../components/RegistroForm'
import { useDados } from '../components/useDados'
import { mensagemDeErro } from '../services/api'
import { formatarDia, formatarValor } from '../services/formatos'
import { CATEGORIAS, obterMeta } from '../services/metas'
import { atualizarRegistro, criarRegistro, excluirRegistro, listarRegistros } from '../services/registros'
import type { DadosRegistro, Registro } from '../services/registros'

function Detalhe({ id }: { id: string }) {
  const carregar = useCallback(() => Promise.all([obterMeta(id), listarRegistros(id)]), [id])
  const { dados, erro, carregando, recarregar } = useDados(carregar)
  const [emEdicao, setEmEdicao] = useState<Registro | null>(null)
  const [erroAcao, setErroAcao] = useState('')

  if (carregando) return <Carregando />
  if (!dados) return <ErroCarregamento mensagem={erro} aoTentar={recarregar} />
  const [meta, registros] = dados

  async function salvar(novos: DadosRegistro) {
    if (emEdicao) await atualizarRegistro(id, emEdicao.id, novos)
    else await criarRegistro(id, novos)
    setEmEdicao(null)
    recarregar()
  }

  async function excluir(registro: Registro) {
    if (!window.confirm(`Excluir o registro de ${formatarDia(registro.data)}?`)) return
    setErroAcao('')
    try {
      await excluirRegistro(id, registro.id)
      if (emEdicao?.id === registro.id) setEmEdicao(null)
      recarregar()
    } catch (e) {
      setErroAcao(mensagemDeErro(e))
    }
  }

  return (
    <>
      <h1 className="mb-1">{meta.nome}</h1>
      <p className="legenda mb-3">
        {CATEGORIAS[meta.categoria]}
        {meta.prazo && ` · prazo ${formatarDia(meta.prazo)}`}
      </p>

      <Card body className="mb-4">
        <ProgressoMeta meta={meta} />
      </Card>

      <RegistroForm key={emEdicao?.id ?? 'novo'} unidade={meta.unidade} registro={emEdicao} aoSalvar={salvar} aoCancelar={() => setEmEdicao(null)} />

      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}
      {erroAcao && <Alert variant="danger">{erroAcao}</Alert>}

      <h2 className="mb-3">Histórico</h2>
      {registros.length === 0 ? (
        <Vazio texto="Nenhum registro ainda. Use o formulário acima para registrar o primeiro." />
      ) : (
        <Card>
          <Table responsive className="mb-0 align-middle tabular">
            <thead>
              <tr>
                <th>Data</th>
                <th>Valor</th>
                <th className="d-none d-md-table-cell">Observação</th>
                <th><span className="visually-hidden">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              {registros.map((registro) => (
                <tr key={registro.id}>
                  <td>
                    {formatarDia(registro.data)}
                    <div className="d-md-none legenda text-break">{registro.observacao}</div>
                  </td>
                  <td>{formatarValor(registro.valor, meta.unidade)}</td>
                  <td className="d-none d-md-table-cell text-secondary text-break">{registro.observacao}</td>
                  <td className="text-end">
                    <Button size="sm" variant="link" className="px-1" onClick={() => setEmEdicao(registro)}>Editar</Button>
                    <Button size="sm" variant="link" className="px-1 text-danger" onClick={() => excluir(registro)}>Excluir</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </>
  )
}

function MetaDetalhe() {
  const { id = '' } = useParams()
  return (
    <main>
      <Container className="pagina">
        <Link to="/metas" className="d-inline-block mb-3">Voltar para metas</Link>
        <Detalhe key={id} id={id} />
      </Container>
    </main>
  )
}

export default MetaDetalhe
