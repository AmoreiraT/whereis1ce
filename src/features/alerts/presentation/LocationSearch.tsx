import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hapticSelection, hapticTap } from '@/shared/utils/haptics';

interface Suggestion {
  id: string;
  label: string;
  center: [number, number];
}

interface LocationSearchProps {
  onSelectLocation: (location: { lng: number; lat: number; label: string }) => void;
  onSearchActivate?: () => void;
}

export function LocationSearch({ onSearchActivate, onSelectLocation }: LocationSearchProps) {
  const { i18n, t } = useTranslation();
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const hasQuery = useMemo(() => query.trim().length >= 2, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };

    window.addEventListener('pointerdown', handleClickOutside);
    return () => window.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!token || !hasQuery) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      try {
        const language = normalizeLanguage(i18n.resolvedLanguage ?? 'en');
        const url = new URL(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query.trim())}.json`,
        );
        url.searchParams.set('access_token', token);
        url.searchParams.set('autocomplete', 'true');
        url.searchParams.set('types', 'place,locality,neighborhood,address');
        url.searchParams.set('limit', '6');
        url.searchParams.set('language', language);

        const response = await fetch(url.toString(), { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Geocoding failed: ${response.status}`);
        }

        const payload = (await response.json()) as {
          features?: Array<{ id: string; place_name: string; center: [number, number] }>;
        };

        const nextSuggestions = (payload.features ?? [])
          .filter((feature) => Array.isArray(feature.center) && feature.center.length === 2)
          .map((feature) => ({
            id: feature.id,
            label: feature.place_name,
            center: feature.center,
          }));

        setSuggestions(nextSuggestions);
        setExpanded(true);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [hasQuery, i18n.resolvedLanguage, query, token]);

  function handleSelect(suggestion: Suggestion) {
    const [lng, lat] = suggestion.center;
    setQuery(suggestion.label);
    setSuggestions([]);
    setExpanded(false);
    hapticSelection();
    onSelectLocation({ lng, lat, label: suggestion.label });
  }

  return (
    <div className="location-search" ref={containerRef}>
      <div className="search-input-wrap">
        <input
          aria-label={t('searchLocation')}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => {
            onSearchActivate?.();
            if (suggestions.length > 0) {
              setExpanded(true);
            }
          }}
          placeholder={t('searchLocation')}
          type="search"
          value={query}
        />
        {query ? (
          <button
            className="search-clear"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
              setExpanded(false);
              hapticTap();
            }}
            type="button"
          >
            {t('clear')}
          </button>
        ) : null}
      </div>

      {expanded ? (
        <div className="search-dropdown" role="listbox">
          {loading ? <p className="search-status">{t('searchLoading')}</p> : null}
          {!loading && hasQuery && suggestions.length === 0 ? (
            <p className="search-status">{t('searchEmpty')}</p>
          ) : null}
          {!loading
            ? suggestions.map((item) => (
                <button
                  className="search-option"
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  type="button"
                >
                  {item.label}
                </button>
              ))
            : null}
        </div>
      ) : null}
    </div>
  );
}

function normalizeLanguage(value: string): string {
  if (value.startsWith('pt')) {
    return 'pt';
  }

  if (value.startsWith('es')) {
    return 'es';
  }

  return 'en';
}
