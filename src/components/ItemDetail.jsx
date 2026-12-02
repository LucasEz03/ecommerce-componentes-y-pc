import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import ItemCount from './ItemCount'

const ItemDetail = ({ product }) => {
    const { name, price, category, img, stock, description, warranty, specs } = product
    const { addItem } = useContext(CartContext)
    const [added, setAdded] = useState(false)

    const handleAdd = (quantity) => {
        addItem(product, quantity)
        setAdded(true)
    }

    return (
        <article className="item-detail">
        <img src={img} alt={name} className="item-detail-img" />

        <div className="item-detail-info">
            <p className="item-detail-category">{category.replace('-', ' ')}</p>
            <h2 className="item-detail-name">{name}</h2>
            <p className="item-detail-price">${price.toLocaleString('es-AR')}</p>
            <p className="item-detail-description">{description}</p>

            {specs && (
            <ul className="item-detail-specs">
                {specs.map((spec) => (
                <li key={spec}>{spec}</li>
                ))}
            </ul>
            )}

            {warranty && <p className="item-detail-warranty">🛡️ {warranty}</p>}
            <p className="item-detail-stock">Stock disponible: {stock}</p>

            {added ? (
            <div className="item-detail-actions">
                <Link to="/cart" className="item-link">Terminar mi compra</Link>
                <Link to="/" className="item-link item-link-secondary">Seguir comprando</Link>
            </div>
            ) : (
            <ItemCount stock={stock} onAdd={handleAdd} />
            )}
        </div>
        </article>
    )
}

export default ItemDetail