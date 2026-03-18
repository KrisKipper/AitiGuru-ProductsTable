import {lazy} from 'react'
import {createBrowserRouter, Navigate, Outlet, RouterProvider} from 'react-router-dom'
import {useSelector} from 'react-redux'
import type {RootState} from '../store/store'
import {AppLayout} from '../layouts/AppLayout'
import {AuthLayout} from '../layouts/AuthLayout'

const LoginPage = lazy(() => import('../../pages/login'))
const ProductsPage = lazy(() => import('../../pages/products'))

function useIsAuthenticated() {
    return useSelector((state: RootState) => Boolean(state.auth.accessToken))
}

function ProtectedRoute() {
    const isAuth = useIsAuthenticated()

    if (!isAuth) {
        return <Navigate to="/login" replace/>
    }

    return <Outlet/>
}

const router = createBrowserRouter([
    {
        element: <AuthLayout/>,
        children: [
            {
                path: '/',
                element: <Navigate to="/products" replace/>,
            },
            {
                element: <AppLayout centered/>,
                children: [
                    {
                        path: '/login',
                        element: <LoginPage/>,
                    },
                ],
            },
            {
                element: <ProtectedRoute/>,
                children: [
                    {
                        element: <AppLayout/>,
                        children: [
                            {
                                path: '/products',
                                element: <ProductsPage/>,
                            },
                        ],
                    },
                ],
            },
            {
                path: '*',
                element: <Navigate to="/products" replace/>,
            },
        ],
    },
])

export function AppRouter() {
    return <RouterProvider router={router}/>
}

