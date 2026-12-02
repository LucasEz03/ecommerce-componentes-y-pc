import { useState } from 'react'
import { Link } from 'react-router-dom'
import getAuthErrorMessage from '../utils/getAuthErrorMessage'

const AuthForm = ({ title, submitLabel, onSubmit, notice, altText, altLink, altLabel }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email.trim() || !password) {
        setError('Completá el email y la contraseña.')
        return
        }

        if (password.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres.')
        return
        }

        setSubmitting(true)
        setError(null)

        try {
        await onSubmit(email.trim(), password)
        } catch (err) {
        setError(getAuthErrorMessage(err))
        } finally {
        setSubmitting(false)
        }
    }

    return (
        <section className="auth">
        <h1>{title}</h1>
        {notice && <p className="auth-notice">{notice}</p>}

        <form className="form" onSubmit={handleSubmit}>
            <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label>
            Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="form-submit" disabled={submitting}>
            {submitting ? 'Procesando...' : submitLabel}
            </button>
        </form>

        <p className="auth-alt">
            {altText} <Link to={altLink}>{altLabel}</Link>
        </p>
        </section>
    )
}

export default AuthForm