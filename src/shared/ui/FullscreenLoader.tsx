import { Spin } from 'antd';
import type { JSX } from 'react';

export const FullscreenLoader = (): JSX.Element => {
  return (
    <div className='h-screen flex items-center justify-center'>
      <Spin size='large' />
    </div>
  );
};
