import type { ReactNode } from "react";
import { NavLink } from 'react-router-dom'
import OrangeLogo from '../assets/Orange Logo.png'

export function Icon({
  children,
  size = 18,
  className = "",
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      {children}
    </svg>
  );
}

export function UploadIcon() {
  return (
    <Icon>
      <path
        d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v3.5A1.5 1.5 0 006.5 20h11a1.5 1.5 0 001.5-1.5V15"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </Icon>
  );
}

export function ChevronIcon() {
  return (
    <Icon size={16}>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </Icon>
  );
}

export function Logo() {
  return (
    <NavLink to={"/dashboard"} className="flex gap-5">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-[10px] border-2 border-orange-500">
        <img src={OrangeLogo}></img>
      </div>
      <div>
        <p className=" relative text-[17px] font-bold leading-none tracking-[-0.03em] text-orange-500">
          <span className="absolute -left-1.5 -top-2.5 h-2 w-2  rounded-full border-2 border-white bg-orange-500 scaleAnime" />
          Orange
        </p>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-500">
          Database
        </p>
      </div>
    </NavLink>
  );
}
