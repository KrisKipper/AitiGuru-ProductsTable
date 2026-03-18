import type {PropsWithChildren} from 'react'
import {Outlet} from 'react-router-dom'

type AppLayoutProps = PropsWithChildren<{
    centered?: boolean
}>

export function AppLayout({centered}: AppLayoutProps) {
    return (
        <div
            style={{
                minHeight: '100vh',
                width: '100vw',
                background: '#ffffff',
                display: centered ? 'flex' : 'block',
                alignItems: centered ? 'center' : undefined,
                justifyContent: centered ? 'center' : undefined,
            }}
        >
            <Outlet/>
        </div>
    )
}

