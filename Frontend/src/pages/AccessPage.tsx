import { useEffect, useRef, useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { field, primary, teams, accountsKey, sessionKey, readAccounts, demoVerifier } from "../Functions/account";
import { DemoAccount } from "@/Types";
import MainHeader from "@/components/Header";

export default function AccessPage({ isLogin, setAccount }: { isLogin: boolean; setAccount: (account: DemoAccount | undefined) => void }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const tab = pathname === '/signup' ? 'signup' : 'login'
  const [step, setStep] = useState<'verify' | 'profile'>('verify')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''))
  const [expiresAt, setExpiresAt] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [identifier, setIdentifier] = useState('')
  const boxes = useRef<(HTMLInputElement | null)[]>([])
  const emailValid = /^[^\s@]+@orange\.com$/i.test(email.trim())

  if (isLogin) return <Navigate to="/dashboard" replace />;

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = String(new FormData(event.currentTarget).get('loginPassword') || '')
    setBusy(true)
    setError('')
    try {
      const found = readAccounts().find((item) =>
        item.email.toLowerCase() === identifier.trim().toLowerCase() ||
        item.username.toLowerCase() === identifier.trim().toLowerCase())
      if (!found || await demoVerifier(password, found.salt) !== found.passwordVerifier) {
        setError('Incorrect email, username, or password. Or Sign up first in this browser.')
        return
      }
      localStorage.setItem(sessionKey, found.email)
      setAccount(found)
      navigate('/dashboard')
    } catch { setError('Could not read local accounts. Check that browser storage is enabled.') }
    finally { setBusy(false) }
  }

  function switchTab(next: 'login' | 'signup') {
    navigate(next === "signup" ? "/signup" : "/login")
    setError('')
    setMessage('')
  }

  function sendCode() {
    if (!emailValid) {
      setError('Please enter your work email ending in @orange.com.')
      return
    }
    const random = crypto.getRandomValues(new Uint32Array(1))[0]
    setCode(String(100000 + random % 900000))
    setDigits(Array(6).fill(''))
    setExpiresAt(Date.now() + 10 * 60 * 1000)
    setError('')
    setMessage('Demo code generated. No email was sent. Use the code below within 10 minutes.')
    boxes.current[0]?.focus()
  }

  function verify(event: FormEvent) {
    event.preventDefault()
    if (!code || digits.join('') !== code || Date.now() > expiresAt) {
      setError('The code is incorrect or expired. Check the demo code or generate a new one.')
      return
    }
    setError('')
    setMessage('')
    setStep('profile')
  }

  async function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('password') !== data.get('confirmPassword')) {
      setError('Passwords do not match.')
      return
    }
    const username = String(data.get('username') || '').trim()
    if (!username || !emailValid) { setError('Enter a username and a valid @orange.com email.'); return }
    setBusy(true)
    try {
      const accounts = readAccounts()
      if (accounts.some((item) => item.email.toLowerCase() === email.trim().toLowerCase() || item.username.toLowerCase() === username.toLowerCase())) {
        setError('That email or username already exists in this browser.')
        return
      }
      const salt = crypto.randomUUID()
      const saved: DemoAccount = {
        email: email.trim().toLowerCase(), username, phone: String(data.get('phone') || ''),
        team: String(data.get('team') || ''), salt,
        passwordVerifier: await demoVerifier(String(data.get('password')), salt),
        createdAt: new Date().toISOString(),
      }
      localStorage.setItem(accountsKey, JSON.stringify([...accounts, saved]))
    } catch {
      setError('Could not save your demo account. Check browser storage or available space.')
      return
    } finally { setBusy(false) }
    setIdentifier(username)
    setCode('')
    setDigits(Array(6).fill(''))
    setStep('verify')
    navigate('/login')
    setError('')
    setMessage('Demo account saved in this browser. Log in with your email or username and the password you chose.')
  }



  return (

    <div className="relative isolate flex flex-1 flex-col overflow-x-hidden overflow-y-scroll bg-[#f8f7f4] font-sans text-slate-900">
      <div aria-hidden="true" className="pointer-events-none absolute -top-60 -right-40 -z-10 h-[680px] w-[680px] rounded-full border-[90px] border-orange-100/60 motion-safe:animate-[ambient-drift_12s_ease-in-out_infinite]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-48 -z-10 h-96 w-96 rounded-full border-[60px] border-orange-100/50" />

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-116">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-100 bg-orange-50 text-orange-700">
              <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="5" y="10" width="14" height="11" rx="3" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
              </svg>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">{tab === 'login' ? 'Welcome back' : step === 'profile' ? 'Make it your workspace' : 'Join your team'}</h1>
            <p className="mt-2 text-sm text-slate-600">{tab === 'login' ? 'Log in to your Orange Database workspace.' : 'Your site data. Your team. One connected workspace.'}</p>
          </div>

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_-32px_rgba(15,23,42,0.22)]">
            <div role="tablist" aria-label="Account access" className="relative grid w-full grid-cols-[1fr_24px_1fr] items-center border-b border-slate-200 bg-slate-50/50">
              <span aria-hidden="true" className={`pointer-events-none absolute bottom-0 h-0.5 w-[calc(50%-12px)] bg-orange-600 transition-transform duration-300 motion-reduce:transition-none ${tab === 'signup' ? 'translate-x-[calc(100%+24px)]' : 'translate-x-0'}`} />
              {(['login', 'signup'] as const).map((item) => (
                <button key={item} id={`${item}-tab`} role="tab" aria-selected={tab === item} aria-controls="access-panel" onClick={() => switchTab(item)} onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    const next = item === 'login' ? 'signup' : 'login'
                    switchTab(next)
                    document.getElementById(`${next}-tab`)?.focus()
                  }
                }} className={`relative min-h-[76px] text-base font-semibold transition-colors duration-300 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500 ${item === 'signup' ? 'col-start-3' : 'col-start-1'} ${tab === item ? 'bg-white text-orange-700' : 'text-slate-600 hover:bg-white hover:text-slate-950'}`}>
                  {item === 'login' ? 'Login' : 'Sign Up'}
                </button>
              ))}
              <span aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-2xl font-light text-slate-500">/</span>
            </div>

            <div key={`${tab}-${step}`} id="access-panel" role="tabpanel" aria-labelledby={`${tab}-tab`} className="p-6 motion-safe:animate-[panel-in_350ms_ease-out] md:p-8">
              {message && <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-900">{message}</p>}
              {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}

              {tab === 'login' ? (
                <form className="space-y-5" onSubmit={login}>
                  <label className="block text-sm font-medium">Email or username
                    <input className={`${field} mt-2`} autoComplete="username" placeholder="you@orange.com or username" required value={identifier} onChange={(event) => setIdentifier(event.target.value)} />
                  </label>
                  <label className="block text-sm font-medium">Password
                    <div className="relative mt-2">
                      <input name="loginPassword" className={`${field} pr-16`} type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required />
                      <button type="button" aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-1 min-h-11 rounded-lg px-3 text-sm text-slate-600 focus-visible:ring-2 focus-visible:ring-orange-500">{showPassword ? 'Hide' : 'Show'}</button>
                    </div>
                  </label>
                  <button className={primary} disabled={busy}>{busy ? 'Checking…' : 'Login'} <span aria-hidden="true">→</span></button>
                  <p className="text-center text-sm text-slate-600">
                    New to the workspace?
                    <br />
                    <button type="button" className="min-h-11 font-semibold text-orange-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-orange-500"
                      onClick={() => switchTab('signup')}>Create New User
                    </button>
                  </p>
                </form>
              ) : step === 'verify' ? (
                <form onSubmit={verify} className="space-y-5">
                  <div className="flex items-center gap-2 text-xs font-semibold"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-white">1</span> Verify email <span className="mx-1 h-px flex-1 bg-slate-200" /><span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600">2</span><span className="text-slate-600">Profile details</span></div>
                  <label className="block text-sm font-medium">Work email
                    <div className="mt-2 flex gap-2">
                      <input className={`${field} min-w-0 flex-1`} type="email" placeholder="you@orange.com" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setCode(''); setDigits(Array(6).fill('')); setMessage('') }} />
                      <button type="button" onClick={sendCode} className="min-h-11 shrink-0 rounded-xl border border-orange-200 bg-orange-50 px-3 text-sm font-semibold text-orange-800 hover:bg-orange-100 focus-visible:ring-2 focus-visible:ring-orange-500">{code ? 'Resend' : 'Send code'}</button>
                    </div>
                  </label>
                  <p className="text-sm text-slate-600">Only @orange.com email addresses are accepted.</p>
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium">Verification code</legend>
                    <div className="grid grid-cols-6 gap-2" onPaste={(event) => {
                      const value = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
                      if (value) { event.preventDefault(); setDigits(Array.from({ length: 6 }, (_, index) => value[index] || '')); boxes.current[Math.min(value.length, 5)]?.focus() }
                    }}>
                      {digits.map((digit, index) => (
                        <input key={index} ref={(node) => { boxes.current[index] = node }} aria-label={`Verification digit ${index + 1}`} className="h-12 min-w-0 rounded-xl border border-slate-200 bg-slate-50 text-center text-lg font-semibold outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" inputMode="numeric" autoComplete={index === 0 ? 'one-time-code' : 'off'} maxLength={1} value={digit} disabled={!code} onChange={(event) => {
                          const value = event.target.value.replace(/\D/g, '').slice(-1)
                          setDigits((current) => current.map((item, i) => i === index ? value : item))
                          if (value) boxes.current[index + 1]?.focus()
                        }} onKeyDown={(event) => { if (event.key === 'Backspace' && !digit) boxes.current[index - 1]?.focus() }} />
                      ))}
                    </div>
                  </fieldset>
                  {code && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Demo verification code: <strong className="tracking-widest">{code}</strong></p>}
                  <button className={primary} disabled={!code || digits.some((digit) => !digit)}>Continue <span aria-hidden="true">→</span></button>
                </form>
              ) : (
                <form onSubmit={finish} className="space-y-4">
                  <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Demo email check complete · {email}</p>
                  {[
                    { name: 'username', label: 'Username', type: 'text', placeholder: 'Choose a username', complete: 'username' },
                    { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '+20 100 000 0000', complete: 'tel' },
                    { name: 'password', label: 'Password', type: 'password', placeholder: 'At least 8 characters', complete: 'new-password' },
                    { name: 'confirmPassword', label: 'Confirm password', type: 'password', placeholder: 'Re-enter your password', complete: 'new-password' },
                  ].map((input) => (
                    <label key={input.name} className="block text-sm font-medium">{input.label}
                      <input className={`${field} mt-2`} name={input.name} type={input.type} autoComplete={input.complete} placeholder={input.placeholder} required minLength={input.type === 'password' ? 8 : undefined} />
                    </label>
                  ))}
                  <label className="block text-sm font-medium">Team
                    <select className={`${field} mt-2`} name="team" required defaultValue="">
                      <option value="" disabled>Select your team</option>{teams.map((team) => <option key={team}>{team}</option>)}</select>
                  </label>
                  <button className={primary} disabled={busy}>{busy ? 'Saving…' : 'Save account & go to Login'} <span aria-hidden="true">→</span></button>
                  <p className="text-center text-xs text-slate-600">Completes your demo profile and returns to Login.</p>
                </form>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
