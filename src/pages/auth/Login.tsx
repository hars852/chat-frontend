import { Link } from 'react-router-dom'
import { LoginForm } from '../../components/auth/LoginForm'
import { routes } from '../../config/routes'
export function Login() { return <section className="auth-card"><span className="eyebrow">CHATSPACE</span><h1>Welcome back</h1><p>Sign in to continue your conversations.</p><LoginForm /><p className="auth-footer">New here? <Link to={routes.signup}>Create an account</Link></p></section> }
