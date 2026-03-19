import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'antd/dist/reset.css';
import './index.css';
import { StoreProvider } from './app/providers/StoreProvider';
import { AntdProvider } from './app/providers/AntdProvider';
import { RootApp } from './app/RootApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider>
      <AntdProvider>
        <RootApp />
      </AntdProvider>
    </StoreProvider>
  </StrictMode>,
);
