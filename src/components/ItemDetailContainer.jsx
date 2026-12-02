import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../mock/asyncMock'
import ItemDetail from './ItemDetail'

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { id } = useParams()

    useEffect(() => {
        setLoading(true)
        setError(null)

        getProductById(id)
        .then((data) => setProduct(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p className="loading">Cargando producto...</p>
    if (error) return <p className="error">{error}</p>

    return <ItemDetail product={product} />
}

export default ItemDetailContainer