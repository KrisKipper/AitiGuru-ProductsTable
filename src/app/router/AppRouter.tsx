import { lazy, Suspense } from 'react'
import { Navigate, Outlet, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Spin } from 'antd'
import { useSelector } from 'react-redux'
import type { RootState } from '../providers/StoreProvider'
import { AppLayout } from '../layouts/AppLayout'

const LoginPage = lazy(() => import('../../pages/login'))
const ProductsPage = lazy(() => import('../../pages/products'))

function FullscreenLoader() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Spin size="large" />
    </div>
  )
}

function AuthLayout() {
  return (
    <Suspense fallback={<FullscreenLoader />}>
      <Outlet />
    </Suspense>
  )
}

function useIsAuthenticated() {
  return useSelector((state: RootState) => Boolean(state.auth.accessToken))
}

function ProtectedRoute() {
  const isAuth = useIsAuthenticated()

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/products" replace />,
      },
      {
        element: <AppLayout centered />,
        children: [
          {
            path: '/login',
            element: <LoginPage />,
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                path: '/products',
                element: <ProductsPage />,
              },
            ],
          },
        ],
      },
      {
        path: '*',
        element: <Navigate to="/products" replace />,
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

