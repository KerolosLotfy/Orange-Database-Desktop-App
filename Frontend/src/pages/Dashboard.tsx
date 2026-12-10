import { useAccount } from "@/components/Workspace";
import { Database } from "@/Data";
import { useNavigate } from "react-router";




export default function DashboardPage() {
    const { username } = useAccount();
    const navigate = useNavigate();
    // const onProfile = () => navigate("/profile");

    return (
        <main className="mx-auto w-full max-w-7xl p-5 md:p-8 lg:p-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">Your workspace at a glance</p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back, {username}.</h1>
                    <p className="mt-2 text-sm text-slate-600">A clearer view of your sites, data, and daily operations.</p>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">Sample data overview</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { label: "Sites in database", value: Database.records.length, note: "Across your demo workspace" },
                    { label: "Stable sites", value: Database.records.filter((record) => record.signal === "Stable").length, note: "Reporting a stable signal" },
                    { label: "Needs attention", value: Database.records.filter((record) => record.alarm !== "Normal").length, note: "Warning or critical alarm" },
                    { label: "Data sources", value: Database.initialImports.length, note: "Available import categories" },
                ].map((metric, index) => <section key={metric.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><h2 className="text-sm font-medium text-slate-600">{metric.label}</h2><span className={`h-2 w-2 rounded-full ${index === 2 ? "bg-orange-500" : "bg-slate-300"}`} /></div><p className="mt-4 text-4xl font-semibold tracking-tight">{metric.value}</p><p className="mt-2 text-xs text-slate-600">{metric.note}</p></section>)}
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <section className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 text-white md:p-9">
                    <span aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full border-[40px] border-orange-500/15" />
                    <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-orange-300">Find what matters</p><h2 className="relative mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-tight">Every site.<br />One connected view.</h2><p className="relative mt-4 max-w-sm text-sm leading-6 text-slate-300">Search a site code and explore its summary, alarms, power, and maintenance in one place.</p><button onClick={() => navigate("/getdata")} className="relative mt-7 min-h-11 rounded-xl bg-orange-500 px-5 text-sm font-bold text-slate-950 hover:bg-orange-300 focus-visible:ring-2 focus-visible:ring-white">Explore site data <span className="ml-4" aria-hidden="true">→</span></button>
                </section>
                <section className="rounded-3xl border border-slate-200 bg-white p-7"><p className="text-xs font-bold uppercase tracking-widest text-slate-600">Quick actions</p><h2 className="mt-2 text-xl font-semibold">Pick up where you need.</h2><div className="mt-5 divide-y divide-slate-100">{[
                    { title: "Import your latest data", detail: "Manage source files and updates", action: () => navigate("/updatedata") },
                    { title: "Find a site", detail: "Search and view site records", action: () => navigate("/getdata") },
                    // { title: "Manage your profile", detail: "Your details, team, and password", action: onProfile },
                ].map((action) =>
                    <button key={action.title} onClick={action.action}
                        className="flex min-h-20 w-full items-center justify-between gap-3 rounded-lg py-4 text-left hover:bg-orange-50 focus-visible:ring-2 focus-visible:ring-orange-600">
                        <span>
                            <span className="block text-sm font-semibold">{action.title}</span>
                            <span className="mt-1 block text-sm text-slate-600">{action.detail}</span>
                        </span>
                        <span aria-hidden="true" className="text-orange-700">↗</span>
                    </button>)}
                </div>
                </section>
            </div>

            <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-6 py-4"><div>
                    <h2 className="text-base font-semibold">Site overview</h2>
                    <p className="mt-1 text-sm text-slate-600">Representative records in your demo database.</p>4
                </div>
                    <button onClick={() => navigate("/getdata")} className="min-h-11 rounded-lg px-3 text-sm font-semibold text-orange-700 hover:bg-orange-50 focus-visible:ring-2 focus-visible:ring-orange-600">View all →</button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                            <tr>{["Site code", "Site name", "Region", "Status"].map((label) => <th key={label} className="px-6 py-3">{label}</th>)}</tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">{Database.records.map((record) => <tr key={record.site}>
                            <td className="whitespace-nowrap px-6 py-4 font-semibold">{record.site}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-slate-600">{record.name}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-slate-600">{record.region}</td>
                            <td className="px-6 py-4">
                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${record.alarm === "Normal" ? "bg-emerald-50 text-emerald-800" : "bg-orange-50 text-orange-800"}`}>{record.signal}</span>
                            </td>
                        </tr>)}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}