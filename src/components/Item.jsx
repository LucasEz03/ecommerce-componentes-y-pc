import { Link } from 'react-router-dom'

const Item = ({ product }) => {
    const { id, name, price, img, category, stock } = product

    return (
        <article className="item-card">
        <img src={img} alt={name} className="item-img" />
        <h3 className="item-name">{name}</h3>
        <p className="item-category">{category.replace('-', ' ')}</p>
        <p className="item-price">${price.toLocaleString('es-AR')}</p>
        <p className="item-stock">Stock: {stock}</p>
        <Link to={`/item/${id}`} className="item-link">Ver detalle</Link>
        </article>
    )
}

export default Item