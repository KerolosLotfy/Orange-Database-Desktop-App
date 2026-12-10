import { navItems } from './nav';
import { FaGear } from 'react-icons/fa6';
import { useLocation, useNavigate } from 'react-router';


export default function MainAside() {
    const navigate = useNavigate();
    const { pathname: page } = useLocation();

    return (
        <aside className="flex max-h-48 min-h-0 shrink-0 flex-col overflow-hidden border-b border-slate-200 bg-white p-3 md:max-h-none md:w-52 md:border-r md:border-b-0 md:p-4 lg:w-60">
            <p className="mb-4 hidden shrink-0 px-3 pt-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 md:block">Workspace</p>
            <nav aria-label="Workspace navigation" className="flex min-h-0 gap-2 overflow-x-auto md:flex-1 md:flex-col md:overflow-x-hidden md:overflow-y-auto">
                {navItems.map((item, index) =>
                    <button key={`${item.id}-${index}`} onClick={() => navigate(item.id)} aria-current={page === item.id ? "page" : undefined} className={`flex min-h-12 flex-1 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-orange-600 md:flex-none ${page === item.id ? "bg-orange-50 text-orange-800 ring-1 ring-orange-100" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
                        <svg aria-hidden="true" className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d={item.path} />
                        </svg>{item.label}
                    </button>)}
            </nav>
            <div className="mt-auto hidden shrink-0 pt-10 md:block">
                <button onClick={() => navigate('/settings')}
                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-orange-600">
                    <FaGear size={15} className='rotate-360' /> Settings
                </button>
                {/* <div className="mt-4 rounded-2xl bg-slate-950 p-4"><p className="text-sm font-semibold text-white">Built for your team.</p><p className="mt-2 text-xs leading-5 text-slate-300">{team} workspace · Browser-only demo data</p><span className="mt-4 block h-1 w-9 rounded-full bg-orange-500" /></div> */}
            </div>
        </aside>
    )

}