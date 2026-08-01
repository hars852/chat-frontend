import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { register as registerAccount } from '../../../redux/slices/authSlice'
import { routes } from '../../../config/routes'
const password = z.string().min(8, 'Use at least 8 characters').regex(/[a-z]/, 'Include a lowercase letter').regex(/[A-Z]/, 'Include an uppercase letter').regex(/\d/, 'Include a number')
const schema = z.object({
  username: z.string().min(3, '3–30 letters, numbers, or underscores').regex(/^[a-zA-Z0-9_]{3,30}$/, '3–30 letters, numbers, or underscores'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().regex(/^\+?[1-9]\d{7,14}$/, 'Enter a valid international phone number (e.g. +919876543210)'),
  password,
  firstName: z.string().optional().or(z.literal('')),
  lastName: z.string().optional().or(z.literal('')),
  profileImage: z.string().url('Enter a valid image URL').optional().or(z.literal('')),
  gender: z.enum(['female', 'male', 'non-binary', 'prefer-not-to-say']).optional(),
})
type Values = z.infer<typeof schema>
export function RegisterForm() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isLoading = useAppSelector((state) => state.auth.isLoading)
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { gender: 'prefer-not-to-say' }
  })
  const submit = async (values: Values) => {
    const result = await dispatch(registerAccount({ ...values, profileImage: values.profileImage || undefined }))
    if (registerAccount.fulfilled.match(result)) {
      toast.success('Your account is ready.')
      navigate(routes.home, { replace: true })
    } else {
      toast.error(result.payload as string)
    }
  }
  return (
    <form className="auth-form register-form" onSubmit={handleSubmit(submit)} noValidate>
      <label>
        Username *
        <input autoComplete="username" placeholder="johndoe" {...register('username')} />
        {errors.username && <small>{errors.username.message}</small>}
      </label>
      <label>
        Email *
        <input type="email" autoComplete="email" placeholder="john@example.com" {...register('email')} />
        {errors.email && <small>{errors.email.message}</small>}
      </label>
      <label>
        Phone number *
        <input type="tel" autoComplete="tel" placeholder="+919876543210" {...register('phone')} />
        {errors.phone && <small>{errors.phone.message}</small>}
      </label>
      <label>
        Password *
        <input type="password" autoComplete="new-password" {...register('password')} />
        {errors.password && <small>{errors.password.message}</small>}
      </label>
      <button disabled={isLoading} type="submit">{isLoading ? 'Creating account…' : 'Create account'}</button>
    </form>
  )
}
