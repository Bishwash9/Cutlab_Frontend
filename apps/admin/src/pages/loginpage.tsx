import LoginForm from '../features/auth/loginform'
import loginIllustration from '../assets/login-illustration.svg'

export default function LoginPage() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#e8f2ff] px-5 py-10 sm:py-12">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="auth-orb absolute -top-16 -left-16 h-52 w-80 -rotate-25 rounded-[45%] bg-[#a9cfff]/60 sm:h-64 sm:w-96" />
        <div className="auth-orb absolute right-[8%] -bottom-20 h-60 w-72 rotate-25 rounded-[45%] bg-[#ffcbbd]/60" style={{ animationDelay: '-3s' }} />
        <div className="auth-orb absolute bottom-[12%] left-[10%] size-28 rounded-full bg-[#a9cfff]/45 sm:size-40" style={{ animationDelay: '-5s' }} />
        <div className="auth-orb absolute top-[18%] right-[13%] hidden size-16 rounded-full bg-[#ffcbbd]/65 sm:block" style={{ animationDelay: '-2s' }} />
        <div className="auth-orb absolute top-[48%] -right-8 size-32 rounded-full bg-[#b6d7ff]/45" style={{ animationDelay: '-4s' }} />
      </div>

      <section aria-labelledby="login-heading" className="auth-card relative w-full max-w-110 overflow-hidden rounded-[28px] border border-[#12345b]/12 bg-white px-6 pt-6 pb-7 shadow-[0_24px_70px_-24px_rgba(18,52,91,0.3)] sm:rounded-4xl sm:px-9 sm:pt-7 sm:pb-8">
        <div className="pointer-events-none absolute top-12 -left-16 h-44 w-44 rounded-full bg-[#f2f7ff]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-10 -right-14 h-44 w-44 rounded-full bg-[#edf4ff]" aria-hidden="true" />

        <div className="relative">
          <header className="text-center">
            <img src={loginIllustration} alt="" className="auth-illustration mx-auto mb-4 h-36 w-full max-w-72 object-contain sm:h-40" />
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#55708e]">
              THE CUTLAB <span className="mx-1 text-[#9aadc2]">/</span> ADMIN
            </p>
            <h1 id="login-heading" className="mt-2 text-[28px] leading-tight font-bold tracking-[-0.035em] text-[#12345b] sm:text-[32px]">
              Welcome back!
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#61748b] sm:text-[13px]">
              Sign in to manage your shop.
            </p>
          </header>

          <LoginForm />

          <footer className="mt-6 flex items-center justify-center gap-1.5 border-t border-[#edf1f6] pt-5 text-[11px] text-[#61748b]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
              <rect x="5" y="10" width="14" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
            </svg>
            Administrator access only
          </footer>
        </div>
      </section>

      <p className="mt-6 text-center text-[11px] text-[#637b96]">
        © {new Date().getFullYear()} CutLab
      </p>
    </main>
  )
}
