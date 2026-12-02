import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

const Cart = () => {
    const { cart, removeItem, clear, totalPrice } = useContext(CartContext)

    if (cart.length === 0) {
        return (
        <section className="cart cart-empty">
            <h1>Tu carrito está vacío</h1>
            <p>Todavía no agregaste ningún producto.</p>
            <Link to="/" className="item-link">Volver al catálogo</Link>
        </section>
        )
    }

    return (
        <section className="cart">
        <h1>Tu carrito</h1>

        <ul className="cart-list">
            {cart.map((prod) => (
            <li key={prod.id} className="cart-item">
                <img src={prod.img} alt={prod.name} className="cart-item-img" />

                <div className="cart-item-info">
                <h3>{prod.name}</h3>
                <p>Cantidad: {prod.quantity}</p>
                <p>Precio unitario: ${prod.price.toLocaleString('es-AR')}</p>
                <p className="cart-item-subtotal">
                    Subtotal: ${(prod.price * prod.quantity).toLocaleString('es-AR')}
                </p>
                </div>

                <button className="cart-remove" onClick={() => removeItem(prod.id)}>
                Eliminar
                </button>
            </li>
            ))}
        </ul>

        <div className="cart-summary">
            <h2>Total: ${totalPrice.toLocaleString('es-AR')}</h2>
            <div className="cart-buttons">
            <button className="cart-clear" onClick={clear}>Vaciar carrito</button>
            <button className="cart-checkout" onClick={() => alert('Próximamente: finalizar compra')}>
                Finalizar compra
            </button>
            </div>
        </div>
        </section>
    )
}

export default Cart