import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { CartContext } from '../context/CartContext'

const CartWidget = () => {
    const { totalItems } = useContext(CartContext)

    return (
        <Link to="/cart" className="cart-widget">
        <FaShoppingCart />
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </Link>
    )
}

export default CartWidget