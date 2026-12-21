import { useId, useState, } from 'react'
import { loginSchema, type LoginSchema } from '../../schema/auth.schema'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { authService } from '../../services/authservice'
import { useAuth } from '../../context/auth'


export default function LoginForm() {
  const formId = useId()
  const [showPassword, setShowPassword] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate();
  // const [showPreviewNotice, setShowPreviewNotice] = useState(false)


  const usernameId = `${formId}-username`
  const passwordId = `${formId}-password`
  const helpId = `${formId}-help`

  //initializing  use form with zod resolver and default value
  const { register, clearErrors, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: ''
    }
  })

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    clearErrors('root');

    try {
      const response = await authService.login(data.username, data.password)

      //support for wrapped or flat response
      const session = response.data ?? response;

      if (!session.accessToken || !session.user) {
        throw new Error(session.message || "Unable to log in. Please try again.")
      }

      console.log('Login successful:', session);

      //small security role check
      if (session.user.role !== 'ADMIN') {
        throw new Error("You do not have permission to access this application.")
      }

      //if login is successful, update the auth context with user data and access token
      if (session.httpStatus === 200 && session.user) {
        login(session.user, session.accessToken);
      }

      //navigate to dashboard after successful login
      navigate('/dashboard', { replace: true });


    } catch (error) {
      console.error('Login failed:', error);
      setError('root.serverError', {
        type: 'server',
        message: (error as Error).message || 'Login failed. Please try again.',
      })
    }
  }

  return (
    <form className="mt-7 space-y-4" onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting} noValidate>
      <div>
        <label htmlFor={usernameId} className="mb-2 block text-xs font-medium text-[#22314a]">
          Username
        </label>
        <input
          id={usernameId}
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Enter your username"
          {...register('username')}

          required
          aria-invalid={Boolean(errors.username)}
          aria-describedby={errors.username ? `${usernameId}-error` : undefined}
          className={`h-12 w-full rounded-xl border bg-[#f4f7fb] px-4 text-sm text-[#12345b] outline-none transition placeholder:text-[#8b99ab] focus:bg-white focus:ring-4 ${errors.username ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-[#e2e9f2] focus:border-[#4776a7] focus:ring-[#dce9f8]'}`}
        />
        {errors.username && (
          <p id={`${usernameId}-error`} className="mt-1.5 text-xs text-red-600">
            {errors.username.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={passwordId} className="mb-2 block text-xs font-medium text-[#22314a]">
          Password
        </label>
        <div className="relative">
          <input
            id={passwordId}
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            {...register('password')}

            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? `${passwordId}-error` : undefined}
            className={`h-12 w-full rounded-xl border bg-[#f4f7fb] py-3 pr-14 pl-4 text-sm text-[#12345b] outline-none transition placeholder:text-[#8b99ab] focus:bg-white focus:ring-4 ${errors.password ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-[#e2e9f2] focus:border-[#4776a7] focus:ring-[#dce9f8]'}`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            aria-controls={passwordId}
            className="absolute top-1 right-1 flex size-10 cursor-pointer items-center justify-center rounded-lg text-[#55708e] transition hover:bg-[#e6edf7] hover:text-[#12345b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4776a7]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
              {showPassword ? (
                <>
                  <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A10 10 0 0 1 12 5c5.5 0 9 7 9 7a17 17 0 0 1-3.2 4.1M6.3 6.3C3.6 8.2 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.1-.9" />
                </>
              ) : (
                <>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>
        {errors.password && (
          <p id={`${passwordId}-error`} className="mt-1.5 text-xs text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="-mt-1 flex justify-end">
        <button
          type="button"
          onClick={() => setShowHelp((visible) => !visible)}
          aria-expanded={showHelp}
          aria-controls={helpId}
          className="min-h-9 cursor-pointer rounded-md px-1 text-xs font-medium text-[#355f8c] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4776a7]"
        >
          Forgot password?
        </button>
      </div>

      <p id={helpId} hidden={!showHelp} className="rounded-xl border border-[#dce6f3] bg-[#f4f7fb] p-3 text-xs leading-relaxed text-[#55708e]">
        Contact your account administrator for help resetting your password.
      </p>
      {errors.root?.serverError && (
        <p role="alert" className="text-sm text-red-600">
          {errors.root.serverError.message}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#234b76] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(35,75,118,0.45)] transition hover:-translate-y-0.5 hover:bg-[#1b3d63] hover:shadow-[0_12px_22px_-6px_rgba(35,75,118,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234b76] active:translate-y-0 motion-reduce:transform-none"
      >
        {isSubmitting ? 'Signing in...' : 'Sign in'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true">
          <path d="M5 12h14m-5-5 5 5-5 5" />
        </svg>
      </button>

      {/* {showPreviewNotice && (
        <p role="status" className="rounded-xl border border-[#dce6f3] bg-[#edf4ff] p-3 text-center text-xs leading-relaxed text-[#355f8c]">
          This is a preview. Sign-in is not enabled yet.
        </p>
      )} */}
    </form>
  )
}
