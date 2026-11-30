import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { listarMetas } from '../services/metas'
import { useAviso } from './useAviso'
import Esqueleto from './Esqueleto'
import Icone from './Icone'
import type { NomeIcone } from './Icone'
import { useDados } from './useDados'

// ⌘ no Mac, Ctrl nos demais.
const ATALHO_BUSCA = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
const MAXIMO_NA_LISTA = 8

const carregarAtivas = () => listarMetas('ATIVA')

type ItemNavProps = { para: string; icone: NomeIcone; texto: string; end?: boolean; aoNavegar?: () => void }

// NavLink já marca o item ativo com a classe "active" e aria-current="page".
function ItemNav({ para, icone, texto, end, aoNavegar }: ItemNavProps) {
  return (
    <NavLink to={para} end={end} className="item-nav" onClick={aoNavegar}>
      <Icone nome={icone} />
      <span className="item-nav-texto">{texto}</span>
    </NavLink>
  )
}

function MetasAtivas({ aoNavegar }: { aoNavegar?: () => void }) {
  const { pathname } = useLocation()
  const { alteracoes } = useAviso()
  const { dados: metas, erro, carregando, recarregar } = useDados(carregarAtivas)

  // Recarrega ao trocar de página e quando algo muda (registro novo altera o %).
  useEffect(recarregar, [pathname, alteracoes, recarregar])

  if (carregando) return <Esqueleto linhas={3} altura={24} />
  if (erro) {
    return (
      <p className="legenda px-2 mb-0">
        Não foi possível carregar.{' '}
        <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={recarregar}>Tentar de novo</button>
      </p>
    )
  }

  return (
    <>
      {metas?.slice(0, MAXIMO_NA_LISTA).map((meta) => (
        <NavLink key={meta.id} to={`/metas/${meta.id}`} className="item-nav" onClick={aoNavegar}>
          <span className="item-nav-texto">{meta.nome}</span>
          <span className="legenda tabular">{meta.percentual}%</span>
        </NavLink>
      ))}
      {metas && metas.length > MAXIMO_NA_LISTA && (
        <Link to="/metas" className="item-nav" onClick={aoNavegar}>
          <span className="item-nav-texto">Ver todas</span>
        </Link>
      )}
    </>
  )
}

type BarraLateralProps = { aoNavegar?: () => void; aoBuscar: () => void }

// Usada fixa no desktop e dentro do Offcanvas no celular (uma só implementação).
function BarraLateral({ aoNavegar, aoBuscar }: BarraLateralProps) {
  const { sair } = useAuth()

  return (
    <div className="barra-lateral">
      <Link to="/" className="marca" onClick={aoNavegar}>Zenith</Link>

      <button type="button" className="botao-busca" onClick={aoBuscar}>
        <Icone nome="buscar" />
        <span className="flex-grow-1">Buscar…</span>
        <kbd className="d-none d-lg-inline">{ATALHO_BUSCA}</kbd>
      </button>

      <nav aria-label="Principal" className="d-flex flex-column gap-1">
        <ItemNav para="/" end icone="visao-geral" texto="Visão geral" aoNavegar={aoNavegar} />
        <ItemNav para="/metas" icone="metas" texto="Metas" aoNavegar={aoNavegar} />
        <ItemNav para="/relatorios" icone="relatorios" texto="Relatórios" aoNavegar={aoNavegar} />

        <h2 className="rotulo-secao">Metas ativas</h2>
        <MetasAtivas aoNavegar={aoNavegar} />
        <Link to="/metas?nova=1" className="item-nav" onClick={aoNavegar}>
          <Icone nome="mais" />
          <span className="item-nav-texto">Nova meta</span>
        </Link>
      </nav>

      <div className="mt-auto pt-3 border-top">
        <button type="button" className="item-nav" onClick={sair}>
          <Icone nome="sair" />
          <span className="item-nav-texto">Sair</span>
        </button>
      </div>
    </div>
  )
}

export default BarraLateral
