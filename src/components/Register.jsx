import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import AuthForm from './AuthForm'

const Register = () => {
    const { register } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleRegister = async (email, password) => {
        await register(email, password)
        navigate('/', { replace: true })
    }

    return (
        <AuthForm
        title="Crear cuenta"
        submitLabel="Registrarme"
        onSubmit={handleRegister}
        altText="¿Ya tenés cuenta?"
        altLink="/login"
        altLabel="Iniciá sesión"
        />
    )
}

export default Register