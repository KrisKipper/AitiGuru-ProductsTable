import type {PropsWithChildren} from 'react'
import {Outlet} from 'react-router-dom'
import {cn} from '../../shared/lib/cn'

type AppLayoutProps = PropsWithChildren<{
    variant?: "default" | "ghost"
}>

export const AppLayout = ({variant = "default"}: AppLayoutProps) => {
    return (
        <div
            className={cn(
                'min-h-screen w-screen',
                variant === "default" ? 'flex items-center justify-center bg-white' : 'px-0 pt-[20px] pb-[37px] bg-[#F3F3F3]',
            )}
        >
            <Outlet/>
        </div>
    )
}

