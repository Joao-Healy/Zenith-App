import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Cabecalho from './components/Cabecalho'
import { useAuth } from './context/auth'
import Cadastro from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import EsqueciSenha from './pages/EsqueciSenha'
import Login from './pages/Login'
import MetaDetalhe from './pages/MetaDetalhe'
import Metas from './pages/Metas'
import Relatorios from './pages/Relatorios'
import RedefinirSenha from './pages/RedefinirSenha'

// Rotas protegidas: sem sessão, volta para o login.
function AreaLogada() {
  if (!useAuth().logado) return <Navigate to="/login" replace />
  return (
    <>
      <Cabecalho />
      <Outlet />
    </>
  )
}

function App() {
  const { logado } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={logado ? <Navigate to="/" replace /> : <Login />} />
      {/* Quem acabou de se cadastrar vai direto criar a primeira meta. */}
      <Route path="/cadastro" element={logado ? <Navigate to="/metas" replace /> : <Cadastro />} />
      <Route path="/esqueci-senha" element={<EsqueciSenha />} />
      <Route path="/redefinir-senha" element={<RedefinirSenha />} />

      <Route element={<AreaLogada />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/metas" element={<Metas />} />
        <Route path="/metas/:id" element={<MetaDetalhe />} />
        <Route path="/relatorios" element={<Relatorios />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
