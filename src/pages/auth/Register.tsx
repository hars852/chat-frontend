import { Link } from 'react-router-dom'
import { RegisterForm } from '../../components/auth/RegisterForm'
import { routes } from '../../config/routes'
export function Register() { return <section className="auth-card auth-card-wide"><span className="eyebrow">CHATSPACE</span><h1>Create your account</h1><p>Join the conversations that matter to you.</p><RegisterForm /><p className="auth-footer">Already a member? <Link to={routes.login}>Sign in</Link></p></section> }
