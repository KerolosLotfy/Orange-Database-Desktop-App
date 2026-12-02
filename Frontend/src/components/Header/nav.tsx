import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Page } from "@/Types";
import { NavLink, useLocation } from "react-router-dom";



type NavProps = {
  page: Page;
  setPage: Dispatch<SetStateAction<Page>>;
};

export const Nav = () => {
  const pathname = useLocation().pathname

  useEffect(() => {
  },[pathname])
    return (
        <nav aria-label="Main navigation" className="flex items-stretch gap-1">
          <NavLink to={"/getdata"}  className='relative px-5 text-[13px] font-semibold transition flex items-center'>
            Get Data
           {pathname == "/getdata" && <span className=" absolute inset-x-4 bottom-0 h-0.5 bg-orange-500" /> }
          </NavLink>
        </nav>
    );
}