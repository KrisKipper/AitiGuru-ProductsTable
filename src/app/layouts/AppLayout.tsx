import type {PropsWithChildren} from 'react'
import {Outlet} from 'react-router-dom'
import {cn} from '../../shared/lib/cn'

type AppLayoutProps = PropsWithChildren<{
    centered?: boolean
}>

export const AppLayout = ({centered}: AppLayoutProps) => {
    return (
        <div
            className={cn(
                'min-h-screen w-screen bg-white',
                centered ? 'flex items-center justify-center' : 'px-8 py-8',
            )}
        >
            <Outlet/>
        </div>
    )
}

