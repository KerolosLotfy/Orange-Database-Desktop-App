import { useState, type FormEvent } from "react";
import OrangeLogo from "../../../public/Orange Logo.png";
import { Logo } from "../Header/Logo";
import VerificationInput from "react-verification-input";
import { Func } from "@/Functions";
import { NavLink, useLocation } from "react-router-dom";
import FormSection from "./form";

type LoginPageProps = {
  onLogin: (email: string) => void;
};




export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("")
  const [error, setError] = useState("");
  const trimmedEmail = email.trim();
  const [randomCode, setRandomCode] = useState("")
  const pathname = useLocation().pathname
  const [page,setPage] = useState('')
  


  

  return (
    <div className="flex min-h-screen min-w-[1024px] items-center justify-center bg-[#f6f7f9] px-8 py-12 text-slate-900">
      <div className="w-full max-w-[520px]">

        <section className="rounded-2xl border border-slate-200 bg-white p-0 shadow-[0_12px_40px_rgba(15,23,42,0.06)] ">

          <div className="flex w-full items-center justify-center rounded-t-2xl border-b border-orange-500 text-white ">
            <NavLink to={'/login'} className={`flex-1 text-center uppercase font-bold  ${pathname=='/login' ? 'bg-transparent' : 'bg-orange-500' } `}>
              login
            </NavLink>

            <span className="text-3xl">/</span>

            <NavLink to={'/signup'}  className={`flex-1 text-center uppercase font-bold  ${pathname=='/signup' ? 'bg-transparent' : 'bg-orange-500' } `}>
              Sign Up
            </NavLink>
          </div>

          <FormSection/>

        </section>
      </div>
    </div>
  );
}
