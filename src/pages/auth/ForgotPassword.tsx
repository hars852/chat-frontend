import { Link } from 'react-router-dom'
import { ForgotPasswordForm } from '../../components/auth/ForgotPasswordForm'
import { routes } from '../../config/routes'
export function ForgotPassword() { return <section className="auth-card"><span className="eyebrow">ACCOUNT RECOVERY</span><h1>Reset your password</h1><p>Enter your email and we’ll send a secure reset link.</p><ForgotPasswordForm /><p className="auth-footer"><Link to={routes.login}>Back to sign in</Link></p></section> }
