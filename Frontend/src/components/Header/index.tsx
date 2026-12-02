import type { Dispatch, SetStateAction } from "react";
import { Nav } from './nav';
import { Func } from '@/Functions';
import { Page } from '@/Types';
import { Logo } from "./Logo";
import { FaKey,FaLock } from "react-icons/fa";
import { NavLink } from "react-router-dom";

type MainHeaderProps = {
  isLogin: boolean;
};

export default function MainHeader ( {isLogin} : MainHeaderProps)  {
    return (
        <header className="relative z-10 flex h-[74px] shrink-0 items-stretch border-b border-slate-200 bg-white px-7 shadow-[0_1px_12px_rgba(15,23,42,0.03)]">
          <div className="flex w-[250px] shrink-0 items-center gap-3">
            <Logo/>
          </div>

         {isLogin && <Nav />}

        {isLogin ?
        (<div className="ml-auto flex items-center gap-4">
          <div className="hidden items-center gap-2 text-[11px] font-medium text-slate-400 lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Connected
          </div>
          <div className="h-6 w-px bg-slate-200" />
            <button
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              type="button"
            >
              <Func.Icon>
                <path
                  d="M18 9a6 6 0 00-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8zM10 21h4"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </Func.Icon>
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange-500 ring-2 ring-white" />
            </button>
            <button
              className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 transition hover:bg-slate-50"
              type="button"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-[10px] font-bold text-white">
                OA
              </span>
              <span className="text-left">
                <span className="block text-[11px] font-semibold text-slate-800">Operator</span>
                <span className="block text-[9px] text-slate-400">Administrator</span>
              </span>
            </button>
        </div>)
        :(
        <div className="ml-auto flex items-center gap-4">
          <div className="h-6 w-px bg-slate-200" />
              <NavLink to={'/login'} className="flex items-center gap-1 rounded-lg py-1 pl-1 pr-2 transition hover:bg-orange-500 text-left bg-transparent border-2 border-orange-500">
                <FaLock/>
                <span className="block text-[14px] p-1 rounded-md font-semibold text-slate-800">Login / Sign Up</span>
              </NavLink>
        </div>)
        }
      </header>
    );
}