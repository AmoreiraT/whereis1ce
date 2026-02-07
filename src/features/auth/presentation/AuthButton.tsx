import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/features/auth/state/AuthContext';

export function AuthButton() {
  const { t } = useTranslation();
  const { user, loading, login, logout } = useAuth();
  const [busy, setBusy] = useState(false);

  if (loading) {
    return <span>{t('loadingAuth')}</span>;
  }

  async function handleAction() {
    setBusy(true);
    try {
      if (user) {
        await logout();
      } else {
        await login();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button className="action-button" disabled={busy} onClick={() => void handleAction()} type="button">
      {user ? t('logout') : t('login')}
    </button>
  );
}
