import { useRef, useState, type ChangeEvent } from "react";
import { Database as data } from "@/Data";
import { Func } from "@/Functions";

export default function UpdatePage() {
    const [imports, setImports] = useState(data.initialImports);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  
    const chooseFile = (id: string, event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
  
      setImports((items) =>
        items.map((item) =>
          item.id === id
            ? { ...item, path: `C:\\Orange Database\\imports\\${file.name}`, updated: false }
            : item,
        ),
      );
    };
  
    const updateFile = (id: string) => {
      const item = imports.find((entry) => entry.id === id);
      if (!item || item.path === "No file selected") return;
  
      setUpdatingId(id);
      window.setTimeout(() => {
        setImports((items) =>
          items.map((entry) => (entry.id === id ? { ...entry, updated: true } : entry)),
        );
        setUpdatingId(null);
      }, 650);
    };
  
    return (
      <main className="flex-1 overflow-auto px-8 pb-10 pt-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Data management
              </p>
              <h1 className="text-[32px] font-semibold tracking-[-0.035em] text-slate-950">
                Update data
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Import source files and publish the latest records to the database.
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Database online
            </div>
          </div>
  
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
            <div className="grid grid-cols-[190px_1fr_118px] border-b border-slate-200 bg-slate-50/80 px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 md:grid-cols-[220px_1fr_118px]">
              <span>Data source</span>
              <span>Import location</span>
              <span className="text-right">Action</span>
            </div>
  
            <div className="divide-y divide-slate-100">
              {imports.map((item) => {
                const hasFile = item.path !== "No file selected";
                const isUpdating = updatingId === item.id;
  
                return (
                  <div
                    className="grid grid-cols-[190px_1fr_118px] items-center gap-5 px-6 py-5 transition-colors hover:bg-orange-50/20 md:grid-cols-[220px_1fr_118px]"
                    key={item.id}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{item.label}</span>
                        {item.updated && (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-400">{item.hint}</p>
                    </div>
  
                    <div className="flex min-w-0 items-center gap-3">
                      <input
                        accept=".csv,.xlsx,.xls,.json"
                        className="hidden"
                        onChange={(event) => chooseFile(item.id, event)}
                        ref={(node) => {
                          inputRefs.current[item.id] = node;
                        }}
                        type="file"
                      />
                      <button
                        className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-orange-300 hover:text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-200"
                        onClick={() => inputRefs.current[item.id]?.click()}
                        type="button"
                      >
                        <Func.UploadIcon />
                        Import
                      </button>
                      <div
                        className={`min-w-0 flex-1 truncate rounded-lg border px-3.5 py-2.5 font-mono text-[11px] ${
                          hasFile
                            ? "border-slate-200 bg-slate-50 text-slate-600"
                            : "border-dashed border-slate-200 bg-white text-slate-400"
                        }`}
                        title={item.path}
                      >
                        {item.path}
                      </div>
                    </div>
  
                    <button
                      className="rounded-lg bg-slate-950 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                      disabled={!hasFile || isUpdating}
                      onClick={() => updateFile(item.id)}
                      type="button"
                    >
                      {isUpdating ? "Updating…" : "Update"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
  
          <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
            <span>Accepted formats: CSV, XLSX and JSON</span>
            <span>Last database sync: Today, 09:42</span>
          </div>
        </div>
      </main>
    );
  }