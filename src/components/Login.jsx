import { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import AuthForm from './AuthForm'

const Login = () => {
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()
    const location = useLocation()
    const from = location.state?.from || '/'

    const handleLogin = async (email, password) => {
        await login(email, password)
        navigate(from, { replace: true })
    }

    return (
        <AuthForm
        title="Iniciar sesión"
        submitLabel="Ingresar"
        onSubmit={handleLogin}
        notice={location.state?.from ? 'Iniciá sesión para continuar con tu compra.' : null}
        altText="¿No tenés cuenta?"
        altLink="/register"
        altLabel="Registrate"
        />
    )
}

export default Login