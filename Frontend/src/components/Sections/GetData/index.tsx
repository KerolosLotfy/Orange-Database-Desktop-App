import { useState } from "react";
import { type DataSection } from "@/Types";
import { Database } from "@/Data";
import { Func } from "@/Functions";
import { AsideSection } from "./AsideSection";





export default function GetDataPage() {
    const emptyFilters = { siteCode: "", siteName: "", year: "", region: "", status: "" };
    const [selected, setSelected] = useState<DataSection>("Search");
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState(emptyFilters);
    const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
    const [selectedSiteCode, setSelectedSiteCode] = useState("");
    const meta = Database.sectionMeta[selected];
    const selectedSite = Database.records.find(
      (record) => record.site.toLowerCase() === selectedSiteCode.toLowerCase(),
    );

    const visibleRecords = Database.records.filter((record) => {
      const matchesQuickSearch =
        `${record.site} ${record.name} ${record.region} ${record.signal} ${record.alarm}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesSelectedSite =
        !selectedSiteCode || record.site.toLowerCase().includes(selectedSiteCode.toLowerCase());
  
      if (selected !== "Search") return matchesQuickSearch && matchesSelectedSite;
  
      return (
        matchesQuickSearch &&
        record.site.toLowerCase().includes(appliedFilters.siteCode.toLowerCase()) &&
        record.name.toLowerCase().includes(appliedFilters.siteName.toLowerCase()) &&
        (!appliedFilters.year || record.year === appliedFilters.year) &&
        (!appliedFilters.region || record.region === appliedFilters.region) &&
        (!appliedFilters.status ||
          record.signal.toLowerCase() === appliedFilters.status.toLowerCase())
      );
    });
  
    return (
      <div className="flex min-h-0 flex-1">
        <AsideSection selected={selected} setSelected={setSelected}/>

        <main className="min-w-0 flex-1 overflow-auto px-8 pb-10 pt-8">
          <div className="mx-auto max-w-280">
            <div className="mb-7 flex items-start justify-between gap-6">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
                  Data explorer
                </p>
                <h1 className="text-[32px] font-semibold tracking-[-0.035em] text-slate-950">
                  {selected}
                </h1>
                <p className="mt-2 text-sm text-slate-500">{meta.description}</p>
              </div>
              {selected !== "Search" && selected !== "Summary" && (
                <button
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-orange-300 hover:text-orange-600"
                  type="button"
                >
                  Export Data
                </button>
              )}
              
              
            </div>
  
            {selected === "Search" && (
              <form
                className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                onSubmit={(event) => {
                  event.preventDefault();
                  setAppliedFilters(filters);
                  setSelectedSiteCode(filters.siteCode.trim().toUpperCase());
                }}
              >
                <div className="mb-5">
                  <h2 className="text-sm font-semibold text-slate-900">Search criteria</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Fill in any combination of fields to narrow the database results.
                  </p>
                </div>
  
                <div className="grid grid-cols-3 gap-4">
                  <label>
                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      Site Code
                    </span>
                    <input
                      className="search-field"
                      onChange={(event) =>
                        setFilters((current) => ({ ...current, siteCode: event.target.value }))
                      }
                      placeholder="e.g. CAI-1042"
                      required
                      value={filters.siteCode}
                    />
                  </label>
                  <label>
                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      Site Name
                    </span>
                    <input
                      className="search-field"
                      onChange={(event) =>
                        setFilters((current) => ({ ...current, siteName: event.target.value }))
                      }
                      placeholder="Enter site name"
                      value={filters.siteName}
                    />
                  </label>
                  <label>
                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      Year
                    </span>
                    <select
                      className="search-field"
                      onChange={(event) =>
                        setFilters((current) => ({ ...current, year: event.target.value }))
                      }
                      value={filters.year}
                    >
                      <option value="">All years</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                      <option value="2022">2022</option>
                    </select>
                  </label>
                  <label>
                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      Region
                    </span>
                    <select
                      className="search-field"
                      onChange={(event) =>
                        setFilters((current) => ({ ...current, region: event.target.value }))
                      }
                      value={filters.region}
                    >
                      <option value="">All regions</option>
                      {Database.records.map((record) => (
                        <option key={record.region} value={record.region}>
                          {record.region}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      Operational Status
                    </span>
                    <select
                      className="search-field"
                      onChange={(event) =>
                        setFilters((current) => ({ ...current, status: event.target.value }))
                      }
                      value={filters.status}
                    >
                      <option value="">All statuses</option>
                      <option value="Stable">Stable</option>
                      <option value="Degraded">Degraded</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </label>
                  <div className="flex items-end gap-2">
                    <button
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:ring-offset-2"
                      type="submit"
                    >
                      <Func.Icon size={17}>
                        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                        <path
                          d="M16 16l4 4"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="1.8"
                        />
                      </Func.Icon>
                      Search
                    </button>
                    <button
                      className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                      onClick={() => {
                        setFilters(emptyFilters);
                        setAppliedFilters(emptyFilters);
                        setSelectedSiteCode("");
                        setQuery("");
                      }}
                      type="button"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </form>
            )}
  
            {selected !== "Search" && (
              <div
                className={`mb-6 flex items-center justify-between rounded-xl border px-5 py-4 ${
                  selectedSiteCode ? "border-orange-200 bg-orange-50/70" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      selectedSiteCode ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    <Func.Icon size={19}>
                      <path
                        d="M12 21s7-5.2 7-12a7 7 0 10-14 0c0 6.8 7 12 7 12z"
                        stroke="currentColor"
                        strokeLinejoin="round"
                        strokeWidth="1.7"
                      />
                      <circle cx="12" cy="9" r="2.3" stroke="currentColor" strokeWidth="1.7" />
                    </Func.Icon>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Active Site Code
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-950">
                        {selectedSiteCode || "No site selected"}
                      </span>
                      {selectedSite && (
                        <>
                          <span className="text-slate-300">/</span>
                          <span className="text-xs text-slate-500">{selectedSite.name}</span>
                        </>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {selectedSiteCode
                        ? `All ${selected.toLowerCase()} data is filtered for this site.`
                        : "Search for a site code before viewing site-specific data."}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedSiteCode && (
                    <button
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white hover:text-slate-900"
                      onClick={() => {
                        setSelectedSiteCode("");
                        setFilters(emptyFilters);
                        setAppliedFilters(emptyFilters);
                      }}
                      type="button"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    className="rounded-lg border border-orange-200 bg-white px-3.5 py-2 text-xs font-bold text-orange-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50"
                    onClick={() => setSelected("Search")}
                    type="button"
                  >
                    {selectedSiteCode ? "Change site" : "Search site"}
                  </button>
                </div>
              </div>
            )}
  
            {selected !== "Search" && selectedSiteCode && (
              <div className="mb-6 grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-400">{meta.metric}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-3xl font-semibold tracking-tight text-slate-950">
                      {meta.value}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-600">{meta.status}</span>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-400">Regions reporting</p>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-3xl font-semibold tracking-tight text-slate-950">12</span>
                    <span className="text-[11px] font-semibold text-emerald-600">All online</span>
                  </div>
                </div>
                <div className="rounded-xl border border-orange-100 bg-orange-50/70 p-5 shadow-sm">
                  <p className="text-xs font-medium text-orange-700/70">Needs attention</p>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-3xl font-semibold tracking-tight text-orange-700">9</span>
                    <span className="text-[11px] font-semibold text-orange-600">Review now</span>
                  </div>
                </div>
              </div>
            )}
  
            {selected !== "Search" && !selectedSiteCode && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Func.Icon size={22}>
                    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                    <path
                      d="M16 16l4 4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                    />
                  </Func.Icon>
                </div>
                <h2 className="mt-4 text-base font-semibold text-slate-900">
                  Select a site to view {selected.toLowerCase()} data
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Use the Search tab to find a Site Code. Your selection will remain active while you
                  move between every data view.
                </p>
                <button
                  className="mt-5 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
                  onClick={() => setSelected("Search")}
                  type="button"
                >
                  Go to Search
                </button>
              </div>
            )}
  
            {(selected === "Search" || selectedSiteCode) && (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      {selected === "Search" ? "Search results" : "Site records"}
                    </h2>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {visibleRecords.length} visible records
                    </p>
                  </div>
                  <div className="relative">
                    <Func.Icon
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={16}
                    >
                      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                      <path
                        d="M16 16l4 4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="1.8"
                      />
                    </Func.Icon>
                    <input
                      aria-label="Search site records"
                      className="w-64 rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search site or region"
                      value={query}
                    />
                  </div>
                </div>
  
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                      <th className="px-5 py-3.5">Site ID</th>
                      <th className="px-5 py-3.5">Region</th>
                      <th className="px-5 py-3.5">Signal</th>
                      <th className="px-5 py-3.5">Alarm status</th>
                      <th className="px-5 py-3.5 text-right">Last update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleRecords.map((record) => (
                      <tr
                        className="text-xs transition-colors hover:bg-slate-50/70"
                        key={record.site}
                      >
                        <td className="px-5 py-4 font-bold text-slate-900">{record.site}</td>
                        <td className="px-5 py-4 text-slate-600">{record.region}</td>
                        <td className="px-5 py-4">
                          <span className="flex items-center gap-2 text-slate-600">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                record.signal === "Stable"
                                  ? "bg-emerald-500"
                                  : record.signal === "Offline"
                                    ? "bg-red-500"
                                    : "bg-amber-500"
                              }`}
                            />
                            {record.signal}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
                              record.alarm === "Normal"
                                ? "bg-emerald-50 text-emerald-700"
                                : record.alarm === "Critical"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {record.alarm}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right text-slate-400">{record.updated}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
  
                {visibleRecords.length === 0 && (
                  <div className="px-6 py-14 text-center text-sm text-slate-400">
                    No site records match your search.
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      </div>
    );
  }