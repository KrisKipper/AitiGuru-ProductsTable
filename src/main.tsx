import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { StoreProvider } from './app/providers/StoreProvider'
import { AntdProvider } from './app/providers/AntdProvider'
import { AppRouter } from './app/router/AppRouter'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { restoreFromStorage } from './entities/auth/model/authSlice'
import type { AppDispatch } from './app/providers/StoreProvider'

function RootApp() {
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(restoreFromStorage())
  }, [dispatch])

  return <AppRouter />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider>
      <AntdProvider>
        <RootApp />
      </AntdProvider>
    </StoreProvider>
  </StrictMode>,
)
