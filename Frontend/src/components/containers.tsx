import type { ReactNode } from "react"

export const MainContainer = ({ children }: { children: ReactNode }) => {
    return (
        <div className="overflow-hidden flex flex-col w-screen h-screen">
            {children}
        </div>
    )
}