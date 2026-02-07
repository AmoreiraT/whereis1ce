import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertForm } from '@/features/alerts/presentation/AlertForm';
import { AlertsMapView } from '@/features/alerts/presentation/AlertsMapView';
import { LegalDrawer } from '@/features/alerts/presentation/LegalDrawer';
import { LocationSearch } from '@/features/alerts/presentation/LocationSearch';
import { AlertsProvider } from '@/features/alerts/state/AlertsContext';
import { useAlerts } from '@/features/alerts/state/AlertsContext';
import { hapticTap } from '@/shared/utils/haptics';
import { preloadMapbox } from '@/shared/utils/mapboxPreload';
import { LanguageSwitcher } from '@/shared/ui/LanguageSwitcher';

type Theme = 'light' | 'dark';

interface FocusLocation {
  id: number;
  lng: number;
  lat: number;
}

export function AlertsPage() {
  return (
    <AlertsProvider>
      <AlertsPageContent />
    </AlertsProvider>
  );
}

function AlertsPageContent() {
  const { i18n, t } = useTranslation();
  const { alerts } = useAlerts();

  const [currentCenter, setCurrentCenter] = useState({ lat: 38.907, lng: -100.04 });
  const [composerOpen, setComposerOpen] = useState(false);
  const [locateRequest, setLocateRequest] = useState(0);
  const [focusLocation, setFocusLocation] = useState<FocusLocation | null>(null);
  const [legalOpen, setLegalOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const [now, setNow] = useState(() => new Date());
  const [showLongPressTip, setShowLongPressTip] = useState(() => {
    return window.localStorage.getItem('whereis1ce-longpress-tip-seen') !== '1';
  });

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('whereis1ce-theme', theme);
  }, [theme]);

  const centerLabel = useMemo(() => {
    return `${currentCenter.lat.toFixed(4)}, ${currentCenter.lng.toFixed(4)}`;
  }, [currentCenter.lat, currentCenter.lng]);

  const formattedNow = useMemo(() => {
    return new Intl.DateTimeFormat(normalizeLocale(i18n.resolvedLanguage), {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: '2-digit',
      month: '2-digit',
    }).format(now);
  }, [i18n.resolvedLanguage, now]);

  const handleLongPressReport = useCallback(
    ({ lat, lng }: { lat: number; lng: number }) => {
      setCurrentCenter({ lat, lng });
      setFocusLocation({ id: Date.now(), lat, lng });
      hapticTap();
      setShowLongPressTip(false);
      window.localStorage.setItem('whereis1ce-longpress-tip-seen', '1');
      setComposerOpen(true);
    },
    [],
  );

  const handleSelectLocation = useCallback(({ lat, lng }: { lat: number; lng: number }) => {
    setFocusLocation({ id: Date.now(), lat, lng });
  }, []);

  const dismissLongPressTip = useCallback(() => {
    setShowLongPressTip(false);
    window.localStorage.setItem('whereis1ce-longpress-tip-seen', '1');
  }, []);

  useEffect(() => {
    if (!showLongPressTip) {
      return;
    }

    const timer = window.setTimeout(() => {
      dismissLongPressTip();
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [dismissLongPressTip, showLongPressTip]);

  return (
    <main className="map-layout">
      <AlertsMapView
        focusLocation={focusLocation}
        locateRequest={locateRequest}
        onCenterChange={setCurrentCenter}
        onLongPressReport={handleLongPressReport}
        reportMode={composerOpen}
        theme={theme}
      />

      <header className="overlay-header">
        <div className="brand-block">
          <h1>{t('appTitle')}</h1>
          <p>{t('appSubtitle')}</p>
        </div>

        <div className="header-controls">
          <button
            className="glass-button"
            onClick={() => {
              hapticTap();
              setLegalOpen(true);
            }}
            type="button"
          >
            {t('legalTitle')}
          </button>

          <button
            className="glass-button"
            onClick={() => {
              hapticTap();
              setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
            }}
            type="button"
          >
            {theme === 'light' ? t('themeDark') : t('themeLight')}
          </button>

          <LanguageSwitcher />
        </div>
      </header>

      <aside className="overlay-status" aria-live="polite">
        <span className="status-pill">{t('alertsCount', { count: alerts.length })}</span>
        <span className="status-pill muted">{centerLabel}</span>
        <span className="status-pill muted">{`${t('currentTime')}: ${formattedNow}`}</span>
      </aside>

      <section className="overlay-search">
        <LocationSearch
          onSearchActivate={() => {
            void preloadMapbox();
          }}
          onSelectLocation={handleSelectLocation}
        />
      </section>

      {showLongPressTip ? (
        <div className="intro-tooltip" role="status">
          <span>{t('longPressHint')}</span>
          <button className="intro-tooltip-close" onClick={dismissLongPressTip} type="button">
            {t('hintDismiss')}
          </button>
        </div>
      ) : null}

      <div className="floating-actions">
        <button
          className="fab secondary"
          onClick={() => {
            hapticTap();
            setLocateRequest((value) => value + 1);
          }}
          type="button"
        >
          {t('useMyLocation')}
        </button>

        <button
          className="fab primary"
          onClick={() => {
            hapticTap();
            void preloadMapbox();
            setComposerOpen(true);
          }}
          type="button"
        >
          {t('newAlert')}
        </button>
      </div>

      <AlertForm
        currentCenter={currentCenter}
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
      />

      <LegalDrawer isOpen={legalOpen} onClose={() => setLegalOpen(false)} />
    </main>
  );
}

function getInitialTheme(): Theme {
  const persisted = window.localStorage.getItem('whereis1ce-theme');
  if (persisted === 'dark' || persisted === 'light') {
    return persisted;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function normalizeLocale(language: string | undefined): string {
  if (!language) {
    return 'en-US';
  }

  if (language.startsWith('pt')) {
    return 'pt-BR';
  }

  if (language.startsWith('es')) {
    return 'es-ES';
  }

  return 'en-US';
}
