import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRouter } from '@/routes/AppRouter';
import { AppProviders } from '@/core/providers/AppProviders';
import { initializeFirebaseAnalytics } from '@/core/firebaseAnalytics';
import '@/core/i18n';
import '@/core/styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>,
);

if (typeof window !== 'undefined') {
  const run = () => void initializeFirebaseAnalytics();
  const idleWindow = window as Window & {
    requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
  };

  if (typeof idleWindow.requestIdleCallback === 'function') {
    idleWindow.requestIdleCallback(run, { timeout: 1500 });
  } else {
    globalThis.setTimeout(run, 300);
  }
}
