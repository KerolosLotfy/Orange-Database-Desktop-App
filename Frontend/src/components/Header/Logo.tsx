import { NavLink } from 'react-router-dom'
import OrangeLogo from '../../../public/Orange Logo.png'


export const Logo =() => {

    return (
        <NavLink to={"/"} className="flex gap-5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-[10px] border-2 border-orange-500">
                <img src={OrangeLogo}></img>
            </div>
            <div>
                <p className=" relative text-[17px] font-bold leading-none tracking-[-0.03em] text-orange-500">
                <span className="absolute -left-1.5 -top-2.5 h-2 w-2  rounded-full border-2 border-white bg-orange-500 scaleAnime" />
                Orange
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Database
                </p>
            </div>
        </NavLink>
    )

}