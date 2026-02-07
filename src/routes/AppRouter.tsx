import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const AlertsPage = lazy(() =>
  import('@/features/alerts/presentation/AlertsPage').then((module) => ({
    default: module.AlertsPage,
  })),
);

export function AppRouter() {
  return (
    <Suspense fallback={<div style={{ padding: '1rem' }}>Loading...</div>}>
      <Routes>
        <Route path="/" element={<AlertsPage />} />
      </Routes>
    </Suspense>
  );
}
