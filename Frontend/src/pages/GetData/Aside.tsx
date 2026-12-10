import type { Dispatch, SetStateAction } from "react";
import { type DataSection } from "@/Types";
import { Database } from "@/Data";
import { Func } from "@/Functions";
import { NavLink } from "react-router-dom";
import { FaCircleArrowLeft } from "react-icons/fa6";

type GetDataPros = {
  selected: DataSection;
  setSelected: Dispatch<SetStateAction<DataSection>>;
};

export const AsideSection = ({ selected, setSelected }: GetDataPros) => {

  return (
    <aside className="relative flex-col flex gap-2 w-59.5 shrink-0  border-r border-slate-200 bg-white px-4 py-6 overflow-hidden h-full">

      <NavLink to={"/dashboard"} className="absolute top-3 left-5 flex gap-1 justify-center items-center text-green-200" title="Back">
        <FaCircleArrowLeft size={20} /> Back
      </NavLink>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mt-5 text-center">
        Data views
      </p>

      <nav aria-label="Data sections" className="space-y-1 overflow-y-auto ">
        {Database.sections.map((section) => (
          <button
            className={`group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition ${selected === section
              ? "bg-orange-50 font-semibold text-orange-700"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            key={section}
            onClick={() => setSelected(section)}
            type="button"
          >
            <span className="flex items-center gap-3">
              <span
                className={`h-1.5 w-1.5 rounded-full ${selected === section ? "bg-orange-500" : "bg-slate-300 group-hover:bg-slate-400"
                  }`}
              />
              {section}
            </span>
            {selected === section && <Func.ChevronIcon />}
          </button>
        ))}
      </nav>

      <div className="mt-8 rounded-xl bg-slate-950 p-4 text-white flex-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-orange-400">
          Live connection
        </p>
        <p className="mt-2 text-sm font-semibold">Data is up to date</p>
        <p className="mt-1 text-[11px] leading-5 text-slate-400">Synced 2 minutes ago</p>
      </div>
    </aside>
  )
}