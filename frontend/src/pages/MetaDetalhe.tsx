import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAviso } from '../components/useAviso'
import BarraProgresso from '../components/BarraProgresso'
import BlocoPropriedades from '../components/BlocoPropriedades'
import CabecalhoPagina from '../components/CabecalhoPagina'
import ConfirmarAcao from '../components/ConfirmarAcao'
import Esqueleto from '../components/Esqueleto'
import { ErroCarregamento, Vazio } from '../components/Estados'
import MenuAcoes from '../components/MenuAcoes'
import PilulaStatus from '../components/PilulaStatus'
import RegistroForm from '../components/RegistroForm'
import { useDados } from '../components/useDados'
import { useGestaoMeta } from '../components/useGestaoMeta'
import { ErroApi } from '../services/api'
import { formatarDia, formatarValor, plural } from '../services/formatos'
import { CATEGORIAS, obterMeta } from '../services/metas'
import type { Meta } from '../services/metas'
import { atualizarRegistro, criarRegistro, excluirRegistro, listarRegistros } from '../services/registros'
import type { DadosRegistro, Registro } from '../services/registros'

// O back devolve no máximo os 200 registros mais recentes.
const MAXIMO_NO_HISTORICO = 200

// 404 vira "não encontrada" (estado próprio da tela); os outros erros seguem para o useDados.
async function carregarMeta(id: string): Promise<[Meta, Registro[]] | 'nao-encontrada'> {
  try {
    return await Promise.all([obterMeta(id), listarRegistros(id)])
  } catch (e) {
    if (e instanceof ErroApi && e.status === 404) return 'nao-encontrada'
    throw e
  }
}

function Propriedades({ meta }: { meta: Meta }) {
  return (
    <BlocoPropriedades
      itens={[
        { rotulo: 'Categoria', valor: CATEGORIAS[meta.categoria] },
        { rotulo: 'Status', valor: <PilulaStatus status={meta.status} /> },
        { rotulo: 'Valor-alvo', valor: <span className="tabular">{formatarValor(meta.valorAlvo, meta.unidade)}</span> },
        ...(meta.prazo ? [{ rotulo: 'Prazo', valor: <span className="tabular">{formatarDia(meta.prazo)}</span> }] : []),
        { rotulo: 'Criada em', valor: <span className="tabular">{formatarDia(meta.criadoEm.slice(0, 10))}</span> },
      ]}
    />
  )
}

type HistoricoProps = { registros: Registro[]; unidade: string | null; aoEditar: (r: Registro) => void; aoExcluir: (r: Registro) => void }

function Historico({ registros, unidade, aoEditar, aoExcluir }: HistoricoProps) {
  return (
    <section aria-labelledby="historico-titulo">
      <div className="d-flex justify-content-between align-items-baseline gap-3 mb-2">
        <h2 id="historico-titulo" className="mb-0">Histórico</h2>
        <span className="legenda tabular">{plural(registros.length, 'registro', 'registros')}</span>
      </div>
      {registros.length === MAXIMO_NO_HISTORICO && <p className="legenda mb-2">Mostrando os 200 mais recentes.</p>}

      {registros.length === 0 ? (
        <Vazio texto="Nenhum registro ainda. Registre o primeiro acima." />
      ) : (
        <ul className="lista">
          {registros.map((registro) => (
            <li key={registro.id} className="d-flex align-items-start gap-3">
              <span className="legenda tabular pt-1">{formatarDia(registro.data)}</span>
              <div className="flex-grow-1 d-flex flex-wrap column-gap-3 pt-1">
                <span className="fw-semibold tabular text-nowrap">+{formatarValor(registro.valor, unidade)}</span>
                {registro.observacao && <span className="text-secondary text-break">{registro.observacao}</span>}
              </div>
              <MenuAcoes
                rotulo={`Ações do registro de ${formatarDia(registro.data)}`}
                itens={[
                  { texto: 'Editar', aoClicar: () => aoEditar(registro) },
                  { texto: 'Excluir', aoClicar: () => aoExcluir(registro), perigo: true },
                ]}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Detalhe({ id }: { id: string }) {
  const carregar = useCallback(() => carregarMeta(id), [id])
  const { dados, erro, carregando, recarregar } = useDados(carregar)
  const { avisar } = useAviso()
  const navegar = useNavigate()
  const { hash } = useLocation()
  const gestao = useGestaoMeta({ aoAlterar: recarregar, aoExcluir: () => navegar('/metas') })
  const [emEdicao, setEmEdicao] = useState<Registro | null>(null)
  const [aExcluir, setAExcluir] = useState<Registro | null>(null)
  const refValor = useRef<HTMLInputElement>(null)
  const carregou = dados !== null

  // Vindo de "Registrar" (#registrar): rola até o formulário e foca o valor.
  useEffect(() => {
    if (!carregou || hash !== '#registrar') return
    document.getElementById('registrar')?.scrollIntoView({ block: 'start' })
    refValor.current?.focus({ preventScroll: true })
  }, [carregou, hash])

  if (carregando) {
    return (
      <div className="pagina-leitura">
        <div className="mb-5"><Esqueleto linhas={1} altura={36} /></div>
        <div className="mb-5"><Esqueleto linhas={4} altura={24} /></div>
        <Esqueleto linhas={1} altura={120} />
      </div>
    )
  }
  if (dados === 'nao-encontrada') {
    return (
      <Vazio texto="Meta não encontrada.">
        <Link to="/metas">Voltar para metas</Link>
      </Vazio>
    )
  }
  if (!dados) return <ErroCarregamento mensagem={erro} aoTentar={recarregar} />
  const [meta, registros] = dados
  const atingida = meta.percentual >= 100 && meta.status === 'ATIVA'

  async function salvarRegistro(novos: DadosRegistro) {
    if (emEdicao) await atualizarRegistro(id, emEdicao.id, novos)
    else await criarRegistro(id, novos)
    avisar(emEdicao ? 'Alterações salvas.' : 'Progresso registrado.')
    setEmEdicao(null)
    recarregar()
  }

  async function confirmarExclusao() {
    if (!aExcluir) return
    await excluirRegistro(id, aExcluir.id)
    if (emEdicao?.id === aExcluir.id) setEmEdicao(null)
    setAExcluir(null)
    avisar('Registro excluído.')
    recarregar()
  }

  return (
    <div className="pagina-leitura">
      <CabecalhoPagina
        trilha={[{ texto: 'Metas', para: '/metas' }, { texto: meta.nome }]}
        titulo={meta.nome}
        acoes={<MenuAcoes rotulo={`Mais ações para ${meta.nome}`} itens={gestao.itensMenu(meta)} />}
      />
      {gestao.alerta}
      {erro && <ErroCarregamento mensagem={erro} aoTentar={recarregar} />}

      <Propriedades meta={meta} />

      <Card body className="mb-5">
        <h2 className="visually-hidden">Progresso</h2>
        <BarraProgresso meta={meta} variante="destaque" />
        {atingida && (
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
            <p className="legenda mb-0">Alvo atingido. Você pode concluir a meta.</p>
            <Button size="sm" variant="outline-secondary" onClick={() => gestao.mudarStatus(meta, 'CONCLUIDA')}>Concluir meta</Button>
          </div>
        )}
      </Card>

      <section id="registrar" aria-label="Registrar progresso">
        <RegistroForm
          key={emEdicao?.id ?? 'novo'}
          unidade={meta.unidade}
          registro={emEdicao}
          aoSalvar={salvarRegistro}
          aoCancelar={() => setEmEdicao(null)}
          refValor={refValor}
        />
      </section>

      <Historico registros={registros} unidade={meta.unidade} aoEditar={setEmEdicao} aoExcluir={setAExcluir} />

      {gestao.modais}
      <ConfirmarAcao
        aberto={aExcluir !== null}
        titulo={`Excluir o registro de ${aExcluir ? formatarDia(aExcluir.data) : ''}?`}
        texto="Isso não pode ser desfeito."
        rotuloConfirmar="Excluir registro"
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setAExcluir(null)}
      />
    </div>
  )
}

function MetaDetalhe() {
  const { id = '' } = useParams()
  // key: trocar de meta (pela sidebar ou busca) recomeça a tela do zero.
  return <Detalhe key={id} id={id} />
}

export default MetaDetalhe
