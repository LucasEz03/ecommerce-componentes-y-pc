import { useContext, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'
import { createOrder } from '../services/ordersService'
import CheckoutForm from './CheckoutForm'
import Loader from './Loader'

const initialForm = { fullName: '', phone: '', address: '', city: '', notes: '' }

const validate = (form) => {
    const errors = {}

    if (!form.fullName.trim()) errors.fullName = 'Ingresá tu nombre y apellido.'
    if (!/^[0-9+\s()-]{8,15}$/.test(form.phone.trim())) errors.phone = 'Ingresá un teléfono válido (8 a 15 dígitos).'
    if (!form.address.trim()) errors.address = 'Ingresá tu dirección.'
    if (!form.city.trim()) errors.city = 'Ingresá tu ciudad.'

    return errors
    }

    const Checkout = () => {
    const { user, loading: authLoading } = useContext(AuthContext)
    const { cart, totalPrice, clear } = useContext(CartContext)
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(null)
    const [orderId, setOrderId] = useState(null)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!user) {
        setSubmitError('Tenés que iniciar sesión para finalizar la compra.')
        return
        }

        if (cart.length === 0) {
        setSubmitError('Tu carrito está vacío.')
        return
        }

        const validationErrors = validate(form)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) return

        setSubmitting(true)
        setSubmitError(null)

        try {
        const id = await createOrder({ user, buyer: form, cart, total: totalPrice })
        setOrderId(id)
        clear()
        } catch (error) {
        console.error(error)
        setSubmitError('No pudimos registrar tu compra. Tu carrito sigue intacto, intentá de nuevo.')
        } finally {
        setSubmitting(false)
        }
    }

    if (orderId) {
        return (
        <section className="checkout checkout-success">
            <h1>¡Compra registrada!</h1>
            <p>Tu número de orden es:</p>
            <p className="order-id">{orderId}</p>
            <Link to="/" className="item-link">Volver al catálogo</Link>
        </section>
        )
    }

    if (authLoading) return <Loader message="Verificando sesión..." />


    if (!user) {
        return (
        <section className="checkout">
            <h1>Finalizar compra</h1>
            <p className="auth-notice">Para finalizar tu compra necesitás iniciar sesión.</p>
            <div className="item-detail-actions">
            <Link to="/login" state={{ from: '/checkout' }} className="item-link">
                Iniciar sesión
            </Link>
            <Link to="/register" className="item-link item-link-secondary">
                Crear cuenta
            </Link>
            </div>
        </section>
        )
    }

    if (cart.length === 0) return <Navigate to="/" replace />

    return (
        <section className="checkout">
        <h1>Finalizar compra</h1>

        <div className="checkout-summary">
            <h2>Resumen</h2>
            <ul>
            {cart.map((prod) => (
                <li key={prod.id}>
                {prod.name} × {prod.quantity}
                <span>${(prod.price * prod.quantity).toLocaleString('es-AR')}</span>
                </li>
            ))}
            </ul>
            <p className="checkout-total">Total: ${totalPrice.toLocaleString('es-AR')}</p>
        </div>

        <CheckoutForm
            form={form}
            errors={errors}
            submitError={submitError}
            submitting={submitting}
            onChange={handleChange}
            onSubmit={handleSubmit}
        />
        </section>
    )
}

export default Checkout