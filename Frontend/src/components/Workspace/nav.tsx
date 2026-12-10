import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Page } from "@/Types";
import { NavLink, useLocation } from "react-router-dom";



type NavProps = {
  page: Page;
  setPage: Dispatch<SetStateAction<Page>>;
};


export const navItems: { id: string; label: string; path: string }[] = [
  {
    id: "/dashboard",
    label: "Dashboard",
    path: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"
  },
  {
    id: "/getdata",
    label: "Get Data",
    path: "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm6-2 6 6"
  },
  {
    id: "/updatedata",
    label: "Update Data",
    path: "M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"
  },
  {
    id: "/users",
    label: "Users",
    path: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm12 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
  },
  {
    id: "/teams",
    label: "Teams",
    path: "M4 4h10v4H9v8H5V8H4V4zm12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-1 5h2a3 3 0 0 1 3 3v3h-5v-6z"
  },

];

export const Nav = () => {
  const pathname = useLocation().pathname

  useEffect(() => {
  }, [pathname])
  return (
    <nav aria-label="Main navigation" className="flex items-stretch gap-1">
      <NavLink to={"/getdata"} className='relative px-5 text-[13px] font-semibold transition flex items-center'>
        Get Data
        {pathname == "/getdata" && <span className=" absolute inset-x-4 bottom-0 h-0.5 bg-orange-500" />}
      </NavLink>
    </nav>
  );
}