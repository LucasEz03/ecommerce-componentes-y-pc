import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import CartWidget from './CartWidget'

const categorias = [
  { id: 'monitores', nombre: 'Monitores' },
  { id: 'placas-madre', nombre: 'Placas madre' },
  { id: 'memoria-ram', nombre: 'Memoria RAM' },
  { id: 'procesadores', nombre: 'Procesadores' },
]

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error(error)
    }
  }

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

        <div className="navbar-user">
          {user ? (
            <>
              <span className="navbar-email">{user.email}</span>
              <button className="navbar-logout" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Ingresar</Link>
              <Link to="/register">Registrarse</Link>
            </>
          )}
        </div>

        <CartWidget />
      </div>
    </nav>
  )
}

export default Navbar