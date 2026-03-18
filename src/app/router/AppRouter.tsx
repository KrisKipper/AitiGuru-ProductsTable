import {lazy} from 'react'
import type {RouteObject} from 'react-router-dom'
import {createBrowserRouter, Navigate, RouterProvider} from 'react-router-dom'
import {AppLayout} from '../layouts/AppLayout'
import {AuthLayout} from '../layouts/AuthLayout'
import {ProtectedRoute} from './guards/ProtectedRoute'

const LoginPage = lazy(() => import('../../pages/login'))
const ProductsPage = lazy(() => import('../../pages/products'))

const routes: RouteObject[] = [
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
]

const router = createBrowserRouter(routes)

export const AppRouter = () => {
    return <RouterProvider router={router}/>
}

