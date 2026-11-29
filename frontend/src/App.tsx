import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Cabecalho from './components/Cabecalho'
import Cadastro from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Metas from './pages/Metas'
import { definirAoSessaoExpirar } from './services/api'
import { lerToken, limparToken } from './services/auth'

function App() {
  const [logado, setLogado] = useState(() => lerToken() !== null)

  function sair() {
    limparToken()
    setLogado(false)
  }

  // Token expirado ou inválido: volta para o login.
  useEffect(() => {
    definirAoSessaoExpirar(sair)
    return () => definirAoSessaoExpirar(null)
  }, [])

  if (!logado) {
    return (
      <Routes>
        <Route path="/login" element={<Login aoEntrar={() => setLogado(true)} />} />
        <Route path="/cadastro" element={<Cadastro aoEntrar={() => setLogado(true)} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <Cabecalho aoSair={sair} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/metas" element={<Metas />} />
        {/* Quem acabou de se cadastrar vai direto criar a primeira meta. */}
        <Route path="/cadastro" element={<Navigate to="/metas" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
