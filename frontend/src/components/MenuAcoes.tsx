import { Fragment } from 'react'
import { Dropdown } from 'react-bootstrap'
import Icone from './Icone'

export type ItemMenu = { texto: string; aoClicar: () => void; perigo?: boolean }

// Menu "⋯" com as ações secundárias. Ações de perigo vêm por último, separadas.
function MenuAcoes({ rotulo, itens }: { rotulo: string; itens: ItemMenu[] }) {
  return (
    <Dropdown align="end">
      <Dropdown.Toggle as="button" type="button" className="botao-icone" aria-label={rotulo}>
        <Icone nome="opcoes" />
      </Dropdown.Toggle>
      <Dropdown.Menu>
        {itens.map((item, i) => (
          <Fragment key={item.texto}>
            {item.perigo && i > 0 && <Dropdown.Divider />}
            <Dropdown.Item as="button" type="button" className={item.perigo ? 'perigo' : undefined} onClick={item.aoClicar}>
              {item.texto}
            </Dropdown.Item>
          </Fragment>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  )
}

export default MenuAcoes
