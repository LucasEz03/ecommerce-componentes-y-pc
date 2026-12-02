import { Link } from 'react-router-dom'
import CartWidget from './CartWidget'

const categorias = [
  { id: 'monitores', nombre: 'Monitores' },
  { id: 'placas-madre', nombre: 'Placas madre' },
  { id: 'memoria-ram', nombre: 'Memoria RAM' },
  { id: 'procesadores', nombre: 'Procesadores' },
]

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">
        <Link to="/">TechStore</Link>
      </h2>

      <div className="navbar-right">
        <ul className="navbar-categorias">
          {categorias.map((cat) => (
            <li key={cat.id}>
              <Link to={`/category/${cat.id}`}>{cat.nombre}</Link>
            </li>
          ))}
        </ul>
        <CartWidget />
      </div>
    </nav>
  )
}

export default Navbar