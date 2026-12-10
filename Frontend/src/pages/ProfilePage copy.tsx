import { useState, type FormEvent } from "react";
import { useAccount, useSetAccount } from "../components/Workspace";
import { field, primary, teams, accountsKey, sessionKey, readAccounts, demoVerifier, shortName, getAccount } from "../Functions/account";
import type { DemoAccount } from "@/Types";

export default function Profile() {


  const account = getAccount();
  // const setAccount = useSetAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const initials = account && shortName(account)

  async function updateProfile(event: FormEvent<HTMLFormElement>, passwordOnly = false) {
    event.preventDefault()
    if (!account) return
    // const form = event.currentTarget
    // const data = new FormData(form)
    // setError('')
    // setMessage('')
    // setBusy(true)

    // try {
    //   const accounts = readAccounts()
    //   const latest = accounts.find((item) => item.email === account.email)
    //   if (!latest) throw new Error('Account not found. Please log in again.')
    //   let updated = { ...latest }
    //   if (passwordOnly) {
    //     const currentPassword = String(data.get('currentPassword') || '')
    //     const password = String(data.get('newPassword') || '')
    //     if (await demoVerifier(currentPassword, latest.salt) !== latest.passwordVerifier) {
    //       throw new Error('Current password is incorrect.')
    //     }
    //     if (password.length < 8) throw new Error('New password must contain at least 8 characters.')
    //     if (password !== data.get('confirmNewPassword')) throw new Error('New passwords do not match.')
    //     if (password === currentPassword) throw new Error('Choose a different new password.')
    //     const salt = crypto.randomUUID()
    //     updated = { ...latest, salt, passwordVerifier: await demoVerifier(password, salt) }
    //   } else {
    //     const username = String(data.get('username') || '').trim()
    //     const nextEmail = String(data.get('email') || '').trim().toLowerCase()
    //     const phone = String(data.get('phone') || '').trim()
    //     const team = String(data.get('team') || '')
    //     if (username.length < 2) throw new Error('Username must contain at least 2 characters.')
    //     if (!/^[^\s@]+@orange\.com$/i.test(nextEmail)) throw new Error('Use an email ending in @orange.com.')
    //     if (!/^[+\d\s().-]{7,25}$/.test(phone)) throw new Error('Enter a valid phone number (7–25 characters).')
    //     if (!teams.includes(team)) throw new Error('Select a valid team.')
    //     if (accounts.some((item) => item.email !== latest.email && (
    //       item.email.toLowerCase() === nextEmail || item.username.toLowerCase() === username.toLowerCase()
    //     ))) throw new Error('That email or username is already used in this browser.')
    //     updated = { ...latest, username, email: nextEmail, phone, team }
    //   }
    //   localStorage.setItem(accountsKey, JSON.stringify(accounts.map((item) =>
    //     item.email === latest.email ? updated : item)))
    //   localStorage.setItem(sessionKey, updated.email)
    //   setAccount(updated)
    //   if (passwordOnly) form.reset()
    //   setMessage(passwordOnly
    //     ? 'Password updated locally. Use your new password next time you log in.'
    //     : 'Profile saved in this browser. Your dashboard header is up to date.')
    // } catch (cause) {
    //   setError(cause instanceof Error ? cause.message : 'Could not save changes. Check browser storage.')
    // } finally { setBusy(false) }
  }



  if (!account) return

  return (
    <main className=" flex-1 mx-auto max-w-3xl px-5 py-12 overflow-y-auto">
      <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Your workspace</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">My profile</h1>
      <p className="mt-2 text-sm text-slate-600">Manage your details and local demo password.</p>
      {message && <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{message}</p>}
      {error && <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}

      <section className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-5 border-b border-slate-200 bg-orange-50/50 p-7">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-orange-600 text-2xl font-bold text-white" aria-label={`Avatar for ${account.username}`}>{initials}</span>
          <div className="min-w-0"><h2 className="break-words text-xl font-semibold">{account.username}</h2><p className="mt-1 break-all text-sm text-slate-600">{account.email}</p><span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-orange-800">{account.team} team</span></div>
        </div>
        <form key={account.email + account.username + account.phone + account.team} className="p-7" onSubmit={(event) => updateProfile(event)}>
          <h2 className="text-lg font-semibold">Personal information</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {[
              { name: 'username', label: 'Username', type: 'text', value: account.username, complete: 'username' },
              { name: 'email', label: 'Work email', type: 'email', value: account.email, complete: 'email' },
              { name: 'phone', label: 'Phone number', type: 'tel', value: account.phone, complete: 'tel' },
            ].map((input) => <label key={input.name} className="block text-sm font-medium">{input.label}
              <input className={`${field} mt-2`} name={input.name} type={input.type} autoComplete={input.complete} defaultValue={input.value} required />
            </label>)}
            <label className="block text-sm font-medium">Team
              <select className={`${field} mt-2`} name="team" defaultValue={account.team} required>{teams.map((team) => <option key={team}>{team}</option>)}</select>
            </label>
          </div>
          <p className="mt-4 text-xs text-slate-600">Email must end in @orange.com. Email changes are not verified in this demo.</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <span className="text-sm text-slate-600">Joined {new Date(account.createdAt).toLocaleDateString()}</span>
            <div className="flex gap-3">
              <button className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-orange-500" type="reset" disabled={busy}>Cancel changes</button>
              <button className={`${primary} w-auto`} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
            </div>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
        <h2 className="text-lg font-semibold">Change password</h2>
        <p className="mt-1 text-sm text-slate-600">Confirm your current password before choosing a new one.</p>
        <form className="mt-5 space-y-5" onSubmit={(event) => updateProfile(event, true)}>
          {[
            { name: 'currentPassword', label: 'Current password', complete: 'current-password' },
            { name: 'newPassword', label: 'New password', complete: 'new-password' },
            { name: 'confirmNewPassword', label: 'Confirm new password', complete: 'new-password' },
          ].map((input) => <label key={input.name} className="block text-sm font-medium">{input.label}
            <input className={`${field} mt-2`} name={input.name} type="password" autoComplete={input.complete} required minLength={input.name === 'currentPassword' ? undefined : 8} placeholder={input.name === 'currentPassword' ? 'Enter current password' : 'At least 8 characters'} />
          </label>)}
          <div className="flex justify-end"><button className={`${primary} w-auto`} disabled={busy}>{busy ? 'Saving…' : 'Update password'}</button></div>
        </form>
      </section>
      <p className="mt-5 text-sm leading-6 text-slate-600">This is a local demo profile. Clearing browser data removes your account. Do not use a real work password or sensitive personal information.</p>
    </main>
  );
}
