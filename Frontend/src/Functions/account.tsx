
import { DemoAccount } from "@/Types"

export const field = 'min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
export const primary = 'flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600'
export const teams = ['Power', 'Sharing', 'Network', 'Operations', 'Maintenance']

export const accountsKey = 'orange-demo-accounts-v1'
export const sessionKey = 'orange-demo-active-email'


export const shortName = (userData: DemoAccount) => {
  return userData?.username.split(/[\s._-]+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
}

export function readAccounts(): DemoAccount[] {
  const value: unknown = JSON.parse(localStorage.getItem(accountsKey) || '[]')
  if (!Array.isArray(value)) throw new Error('Invalid local data')
  return value.filter((item): item is DemoAccount =>
    !!item && ['email', 'username', 'phone', 'team', 'salt', 'passwordVerifier', 'createdAt']
      .every((key) => typeof item[key] === 'string'))
}

// Browser-only demo credential comparison; never a replacement for server authentication.
export async function demoVerifier(password: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 210000, hash: 'SHA-256',
  }, key, 256)
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

// export function Brand() {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/15">
//         <span className="h-5 w-5 rounded-full border-[4px] border-white" />
//       </div>
//       <div>
//         <p className="text-xl font-bold tracking-tight text-slate-950">Orange</p>
//         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Database</p>
//       </div>
//     </div>
//   )
// }



export const getAccount = () => {

  try {
    return readAccounts().find(item => item.email === localStorage.getItem(sessionKey));
  } catch {
    return undefined;
  }
}

