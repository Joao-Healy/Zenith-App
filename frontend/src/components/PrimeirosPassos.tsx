import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// Primeiro acesso: três passos simples, sem checklist nem barra de "onboarding completo".
function PrimeirosPassos() {
  return (
    <Card body className="pagina-leitura">
      <h2 className="mb-3">Comece por uma meta</h2>
      <ol className="mb-4 ps-3">
        <li className="mb-2">Crie uma meta com um valor-alvo. Ex.: correr 50 km no mês.</li>
        <li className="mb-2">Registre o progresso quando fizer algo por ela.</li>
        <li>Acompanhe aqui a evolução e a consistência.</li>
      </ol>
      <Link to="/metas?nova=1" className="btn btn-primary">Criar primeira meta</Link>
    </Card>
  )
}

export default PrimeirosPassos
