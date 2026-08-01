import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { login } from '../../../redux/slices/authSlice'
import { routes } from '../../../config/routes'

const schema = z.object({ identifier: z.string().min(3, 'Enter your email or username'), password: z.string().min(1, 'Password is required'), rememberMe: z.boolean() })
type Values = z.infer<typeof schema>
export function LoginForm() {
  const dispatch = useAppDispatch(); const navigate = useNavigate(); const isLoading = useAppSelector((state) => state.auth.isLoading)
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { rememberMe: true } })
  const submit = async (values: Values) => { const result = await dispatch(login(values)); if (login.fulfilled.match(result)) { toast.success('Welcome back!'); navigate(routes.home, { replace: true }) } else toast.error(result.payload as string) }
  return <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate><label>Email or username<input autoComplete="username" {...register('identifier')} />{errors.identifier && <small>{errors.identifier.message}</small>}</label><label>Password<input type="password" autoComplete="current-password" {...register('password')} />{errors.password && <small>{errors.password.message}</small>}</label><label className="check"><input type="checkbox" {...register('rememberMe')} /> Keep me signed in</label><button disabled={isLoading} type="submit">{isLoading ? 'Signing in…' : 'Sign in'}</button><Link to={routes.forgotPassword}>Forgot your password?</Link></form>
}
