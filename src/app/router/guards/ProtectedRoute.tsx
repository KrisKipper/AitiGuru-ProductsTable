import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export const ProtectedRoute = () => {
  const isAuth = useSelector((state: RootState) => Boolean(state.auth.accessToken));

  if (!isAuth) {
    return <Navigate to='/login' replace />;
  }

  return <Outlet />;
};
