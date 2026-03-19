import type {RouteObject} from 'react-router-dom';
import {Navigate} from 'react-router-dom';
import {AppLayout} from '../layouts/AppLayout';
import {AuthLayout} from '../layouts/AuthLayout';
import {ProtectedRoute} from './guards/ProtectedRoute';
import {LoginPage, ProductsPage} from './pages';

export const routes: RouteObject[] = [
    {
        element: <AuthLayout/>,
        children: [
            {
                path: '/',
                element: <Navigate to='/products' replace/>,
            },
            {
                element: <AppLayout/>,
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
                        element: <AppLayout variant={'ghost'}/>,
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
                element: <Navigate to='/products' replace/>,
            },
        ],
    },
];
