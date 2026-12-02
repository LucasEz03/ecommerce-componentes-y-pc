import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../services/productsService'
import ItemList from './ItemList'
import Loader from './Loader'

const ItemListContainer = ({ greeting }) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { categoryId } = useParams()

    useEffect(() => {
        const loadProducts = async () => {
        setLoading(true)
        setError(null)

        try {
            const data = await getProducts(categoryId)
            setProducts(data)
        } catch (err) {
            console.error(err)
            setError('No pudimos cargar los productos. Intentá de nuevo más tarde.')
        } finally {
            setLoading(false)
        }
        }

        loadProducts()
    }, [categoryId])

    return (
        <section className="item-list-container">
        <h1>{greeting}</h1>
        {loading && <Loader message="Cargando productos..." />}
        {error && <p className="error">{error}</p>}
        {!loading && !error && products.length === 0 && (
            <p className="error">No hay productos en esta categoría</p>
        )}
        {!loading && !error && products.length > 0 && <ItemList products={products} />}
        </section>
    )
}

export default ItemListContainer