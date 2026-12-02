import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <section className="not-found">
        <h1>404</h1>
        <p>La página que buscás no existe.</p>
        <Link to="/" className="item-link">Volver a la tienda</Link>
        </section>
    )
}

export default NotFound