import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Modal } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { listarMetas } from '../services/metas'
import type { StatusMeta } from '../services/metas'
import PilulaStatus from './PilulaStatus'
import { useDados } from './useDados'

type Opcao = { id: string; texto: string; para: string; tipo: string; status?: StatusMeta }

const FIXAS: Opcao[] = [
  { id: 'visao-geral', texto: 'Visão geral', para: '/', tipo: 'Página' },
  { id: 'metas', texto: 'Metas', para: '/metas', tipo: 'Página' },
  { id: 'relatorios', texto: 'Relatórios', para: '/relatorios', tipo: 'Página' },
  { id: 'nova-meta', texto: 'Nova meta', para: '/metas?nova=1', tipo: 'Ação' },
]

const carregarTodas = () => listarMetas()

// "Saúde" e "saude" batem: compara sem acento e sem maiúsculas.
const normalizar = (texto: string) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

type PaletaComandosProps = { aberta: boolean; aoFechar: () => void }

// Busca rápida (Ctrl/⌘ + K) por páginas e metas. Esc fecha e devolve o foco.
function PaletaComandos({ aberta, aoFechar }: PaletaComandosProps) {
  return (
    <Modal show={aberta} onHide={aoFechar} fullscreen="sm-down" className="paleta" aria-label="Buscar páginas e metas">
      <Busca aoFechar={aoFechar} />
    </Modal>
  )
}

// Montada só com a paleta aberta: busca as metas atuais e começa com o campo vazio.
function Busca({ aoFechar }: { aoFechar: () => void }) {
  const navegar = useNavigate()
  const { dados: metas, erro, carregando } = useDados(carregarTodas)
  const [termo, setTermo] = useState('')
  const [ativa, setAtiva] = useState(0)

  const daMeta = (metas ?? []).map((m) => ({ id: m.id, texto: m.nome, para: `/metas/${m.id}`, tipo: 'Meta', status: m.status }))
  const opcoes = [...FIXAS, ...daMeta].filter((o) => normalizar(o.texto).includes(normalizar(termo.trim())))
  const indice = Math.min(ativa, opcoes.length - 1)

  function abrir(opcao: Opcao) {
    aoFechar()
    navegar(opcao.para)
  }

  function aoTeclar(evento: KeyboardEvent) {
    if (opcoes.length === 0) return
    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault()
      const passo = evento.key === 'ArrowDown' ? 1 : -1
      const nova = (indice + passo + opcoes.length) % opcoes.length
      setAtiva(nova)
      // Mantém a opção marcada visível quando a lista rola.
      document.getElementById(`paleta-${opcoes[nova].id}`)?.scrollIntoView({ block: 'nearest' })
    } else if (evento.key === 'Enter') {
      evento.preventDefault()
      abrir(opcoes[indice])
    }
  }

  return (
    <>
      <input
        className="form-control paleta-busca"
        placeholder="Buscar páginas e metas…"
        aria-label="Buscar páginas e metas"
        role="combobox"
        aria-expanded="true"
        aria-controls="paleta-lista"
        aria-autocomplete="list"
        aria-activedescendant={opcoes.length > 0 ? `paleta-${opcoes[indice].id}` : undefined}
        value={termo}
        onChange={(e) => {
          setTermo(e.target.value)
          setAtiva(0)
        }}
        onKeyDown={aoTeclar}
        autoFocus
      />

      <ul id="paleta-lista" role="listbox" aria-label="Resultados" className="paleta-lista">
        {opcoes.map((opcao, i) => (
          <li
            key={opcao.id}
            id={`paleta-${opcao.id}`}
            role="option"
            aria-selected={i === indice}
            className="paleta-opcao"
            onMouseMove={() => setAtiva(i)}
            onClick={() => abrir(opcao)}
          >
            <span className="flex-grow-1 text-truncate">{opcao.texto}</span>
            {opcao.status && opcao.status !== 'ATIVA' && <PilulaStatus status={opcao.status} />}
            <span className="legenda">{opcao.tipo}</span>
          </li>
        ))}
      </ul>

      <p className="legenda px-4 pb-3 mb-0" aria-live="polite">
        {opcoes.length === 0 && `Nada encontrado para “${termo.trim()}”.`}
        {carregando && 'Carregando metas…'}
        {erro && `Não foi possível carregar as metas: ${erro}`}
      </p>
    </>
  )
}

export default PaletaComandos
