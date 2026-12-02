import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../mock/asyncMock'
import ItemList from './ItemList'

const ItemListContainer = ({ greeting }) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const { categoryId } = useParams()

    useEffect(() => {
        setLoading(true)

        getProducts(categoryId)
        .then((data) => setProducts(data))
        .catch((error) => console.error(error))
        .finally(() => setLoading(false))
    }, [categoryId])

    return (
        <section className="item-list-container">
        <h1>{greeting}</h1>
        {loading ? (
            <p className="loading">Cargando productos...</p>
        ) : products.length === 0 ? (
            <p className="error">No hay productos en esta categoría</p>
        ) : (
            <ItemList products={products} />
        )}
        </section>
    )
}

export default ItemListContainer