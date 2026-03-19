import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { FullscreenLoader } from '../../shared/ui/FullscreenLoader';

export const AuthLayout = () => {
  return (
    <Suspense fallback={<FullscreenLoader />}>
      <Outlet />
    </Suspense>
  );
};
