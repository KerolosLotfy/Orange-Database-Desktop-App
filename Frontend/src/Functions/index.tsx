import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { type ImportRow, type Page, type DataSection } from "../Types";



function Icon({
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


function UploadIcon() {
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

function ChevronIcon() {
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


const generateRandomCode = (len: number = 8) => {
  let str = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let randomCode = ''
  for (let i = 0; i < len; i++) {
    randomCode += str[Math.floor(Math.random() * str.length) - 1]
  }

  return randomCode
}


export const Func = { Icon, UploadIcon, ChevronIcon, generateRandomCode }



// export const FaIcon = ({path, size,}) => {
//   return (
//     <NavLink to={"/dashboard"} className="absolute top-3 left-5 flex gap-1 justify-center items-center text-orange-500" title="Back">
//       <FaCircleArrowLeft size={25} /> Back
//     </NavLink>
//   )
// }