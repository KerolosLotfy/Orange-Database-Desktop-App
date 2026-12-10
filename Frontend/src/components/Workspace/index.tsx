import { useState } from 'react';
import { Navigate, Outlet, useLocation, useOutletContext } from 'react-router';
import { getAccount } from '../../Functions/account';
import type { AccountContext } from '@/Types';
import MainAside from './asideSection';




export function useAccount() { return useOutletContext<AccountContext>().account; }
export function useSetAccount() { return useOutletContext<AccountContext>().setAccount; }

export default function Workspace() {
    const [account, setAccount] = useState(() => getAccount());
    const { pathname: page } = useLocation();

    if (!account) return <Navigate to="/login" replace />;

    return (


        <main className=" flex flex-1 flex-col overflow-hidden md:flex-row">

            <MainAside />

            <div key={page} className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto motion-safe:animate-[panel-in_350ms_ease-out]">
                <Outlet context={{ account, setAccount }} />
            </div>

        </main>

    );
}
