import type { Map as MapboxMap } from 'mapbox-gl';
import { Feature, FeatureCollection, GeoJsonProperties, Point, Polygon } from 'geojson';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert } from '@/features/alerts/domain/Alert';
import { useAlerts } from '@/features/alerts/state/AlertsContext';
import { createCirclePolygon } from '@/shared/utils/geo';
import { preloadMapbox } from '@/shared/utils/mapboxPreload';

const SOURCE_ID = 'alerts-geojson-source';
const FILL_LAYER_ID = 'alerts-fill-layer';
const OUTLINE_LAYER_ID = 'alerts-outline-layer';
const POINT_SOURCE_ID = 'alerts-point-source';
const MARKER_BUBBLE_LAYER_ID = 'alerts-marker-bubble-layer';
const MARKER_TEXT_LAYER_ID = 'alerts-marker-text-layer';
const LONG_PRESS_MS = 560;
const LONG_PRESS_DRAG_TOLERANCE = 10;

interface AlertsMapViewProps {
  focusLocation: { id: number; lng: number; lat: number } | null;
  locateRequest: number;
  onCenterChange: (center: { lat: number; lng: number }) => void;
  onLongPressReport: (center: { lat: number; lng: number }) => void;
  reportMode: boolean;
  theme: 'light' | 'dark';
}

export function AlertsMapView({
  focusLocation,
  locateRequest,
  onCenterChange,
  onLongPressReport,
  reportMode,
  theme,
}: AlertsMapViewProps) {
  const { i18n, t } = useTranslation();
  const { alerts, loading } = useAlerts();

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapboxMap | null>(null);
  const onCenterChangeRef = useRef(onCenterChange);
  const onLongPressReportRef = useRef(onLongPressReport);

  const styleUrl =
    theme === 'dark' ? 'mapbox://styles/mapbox/navigation-night-v1' : 'mapbox://styles/mapbox/navigation-day-v1';
  const styleRef = useRef<string>(styleUrl);

  const popupContextRef = useRef({
    radiusLabel: t('mapPopupRadius'),
    timeLabel: t('mapPopupTime'),
    locale: normalizeLocale(i18n.resolvedLanguage),
    typeLabels: {
      inspection: t('typeInspection'),
      checkpoint: t('typeCheckpoint'),
      rights: t('typeRights'),
      support: t('typeSupport'),
    },
  });

  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartPointRef = useRef<{ x: number; y: number } | null>(null);
  const longPressLngLatRef = useRef<{ lng: number; lat: number } | null>(null);
  const suppressClickRef = useRef(false);
  const pulseTimerRef = useRef<number | null>(null);

  const [mapReady, setMapReady] = useState(false);
  const [pinPulse, setPinPulse] = useState(false);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  const mapData = useMemo(() => toMapFeatureCollections(alerts), [alerts]);

  useEffect(() => {
    onCenterChangeRef.current = onCenterChange;
  }, [onCenterChange]);

  useEffect(() => {
    onLongPressReportRef.current = onLongPressReport;
  }, [onLongPressReport]);

  useEffect(() => {
    popupContextRef.current = {
      radiusLabel: t('mapPopupRadius'),
      timeLabel: t('mapPopupTime'),
      locale: normalizeLocale(i18n.resolvedLanguage),
      typeLabels: {
        inspection: t('typeInspection'),
        checkpoint: t('typeCheckpoint'),
        rights: t('typeRights'),
        support: t('typeSupport'),
      },
    };
  }, [i18n.resolvedLanguage, t]);

  useEffect(() => {
    if (!mapContainerRef.current || !token) {
      return;
    }

    let disposed = false;
    let mapInstance: MapboxMap | null = null;

    const clearLongPress = () => {
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = null;
      }
      longPressStartPointRef.current = null;
      longPressLngLatRef.current = null;
    };

    const initMap = async () => {
      const mapboxModule = await preloadMapbox();
      if (disposed || !mapContainerRef.current) {
        return;
      }

      mapboxModule.default.accessToken = token;

      const map = new mapboxModule.default.Map({
        container: mapContainerRef.current,
        style: styleRef.current,
        center: [-100.04, 38.907],
        zoom: 3.5,
      });

      map.addControl(new mapboxModule.default.NavigationControl({ showCompass: false }), 'bottom-right');

      map.on('moveend', () => {
        const center = map.getCenter();
        onCenterChangeRef.current({ lat: center.lat, lng: center.lng });
      });

      map.on('load', () => {
        ensureAlertLayers(
          map,
          { type: 'FeatureCollection', features: [] },
          { type: 'FeatureCollection', features: [] },
        );
        setMapReady(true);
      });

      const beginLongPress = (event: { lngLat: { lng: number; lat: number }; point: { x: number; y: number } }) => {
        clearLongPress();
        longPressStartPointRef.current = { x: event.point.x, y: event.point.y };
        longPressLngLatRef.current = { lng: event.lngLat.lng, lat: event.lngLat.lat };

        longPressTimerRef.current = window.setTimeout(() => {
          if (!longPressLngLatRef.current) {
            return;
          }

          suppressClickRef.current = true;
          setPinPulse(true);
          if (pulseTimerRef.current !== null) {
            window.clearTimeout(pulseTimerRef.current);
          }
          pulseTimerRef.current = window.setTimeout(() => {
            setPinPulse(false);
            pulseTimerRef.current = null;
          }, 420);

          onLongPressReportRef.current(longPressLngLatRef.current);
          clearLongPress();
        }, LONG_PRESS_MS);
      };

      const trackLongPressMove = (event: { point: { x: number; y: number } }) => {
        const start = longPressStartPointRef.current;
        if (!start || longPressTimerRef.current === null) {
          return;
        }

        const dx = event.point.x - start.x;
        const dy = event.point.y - start.y;
        if (Math.hypot(dx, dy) > LONG_PRESS_DRAG_TOLERANCE) {
          clearLongPress();
        }
      };

      map.on('mousedown', beginLongPress);
      map.on('touchstart', beginLongPress);
      map.on('mousemove', trackLongPressMove);
      map.on('touchmove', trackLongPressMove);
      map.on('mouseup', clearLongPress);
      map.on('touchend', clearLongPress);
      map.on('touchcancel', clearLongPress);
      map.on('dragstart', clearLongPress);
      map.on('zoomstart', clearLongPress);
      map.on('rotatestart', clearLongPress);
      map.on('pitchstart', clearLongPress);

      map.on('click', (event) => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false;
          return;
        }

        const feature = map.queryRenderedFeatures(event.point, {
          layers: [MARKER_TEXT_LAYER_ID, MARKER_BUBBLE_LAYER_ID, FILL_LAYER_ID],
        })[0];

        if (!feature) {
          return;
        }

        const properties = feature.properties as GeoJsonProperties;
        const popup = new mapboxModule.default.Popup({ closeButton: true, offset: 14 });
        const popupContext = popupContextRef.current;
        const rawType = String(propertyValue(properties, 'type') ?? 'inspection') as Alert['type'];
        const typeLabel = popupContext.typeLabels[rawType] ?? popupContext.typeLabels.inspection;
        const createdAt = Number(propertyValue(properties, 'createdAt'));
        const markerNumber = propertyValue(properties, 'markerNumber');

        popup
          .setLngLat(event.lngLat)
          .setHTML(
            `<strong>${safeValue(typeLabel)} • ${safeValue(markerNumber)}</strong><br/>${safeValue(propertyValue(properties, 'description'))}<br/>${popupContext.radiusLabel}: ${safeValue(propertyValue(properties, 'radius'))}m<br/>${popupContext.timeLabel}: ${formatAlertTime(Number.isFinite(createdAt) ? createdAt : null, popupContext.locale)}`,
          )
          .addTo(map);
      });

      map.on('mousemove', (event) => {
        trackLongPressMove(event);
        const isOverAlert =
          map.queryRenderedFeatures(event.point, {
            layers: [MARKER_TEXT_LAYER_ID, MARKER_BUBBLE_LAYER_ID, FILL_LAYER_ID],
          }).length > 0;
        map.getCanvas().style.cursor = isOverAlert ? 'pointer' : '';
      });

      mapRef.current = map;
      mapInstance = map;
    };

    void initMap();

    return () => {
      disposed = true;
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = null;
      }
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
      mapInstance?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [token]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) {
      return;
    }

    ensureAlertLayers(map, mapData.polygons, mapData.points);
  }, [mapData, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) {
      return;
    }

    if (styleRef.current === styleUrl) {
      return;
    }

    styleRef.current = styleUrl;
    map.setStyle(styleUrl);
    map.once('style.load', () => {
      ensureAlertLayers(map, mapData.polygons, mapData.points);
    });
  }, [mapData, mapReady, styleUrl]);

  useEffect(() => {
    if (!focusLocation) {
      return;
    }

    const map = mapRef.current;
    if (!map) {
      return;
    }

    map.flyTo({ center: [focusLocation.lng, focusLocation.lat], zoom: 12, essential: true });
  }, [focusLocation]);

  useEffect(() => {
    if (!locateRequest) {
      return;
    }

    const map = mapRef.current;
    if (!map || !('geolocation' in navigator)) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        map.flyTo({ center: [coords.longitude, coords.latitude], zoom: 14, essential: true });
      },
      () => {
        // If user denies location, we simply keep current map center.
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }, [locateRequest]);

  if (!token) {
    return <div className="map-placeholder">{t('mapTokenMissing')}</div>;
  }

  return (
    <div className="map-shell">
      <div className="map-canvas" ref={mapContainerRef} />

      {loading ? <p className="map-loading">{t('loadingAlerts')}</p> : null}

      <div className={`center-pin ${reportMode ? 'active' : ''} ${pinPulse ? 'pulse' : ''}`} aria-hidden="true">
        <div className="center-pin-head" />
        <div className="center-pin-shadow" />
      </div>

      {reportMode ? <p className="center-hint">{t('mapMoveHint')}</p> : null}
    </div>
  );
}

function ensureAlertLayers(map: MapboxMap, polygonData: FeatureCollection, pointData: FeatureCollection) {
  const rootTheme = document.documentElement.dataset.theme;
  const fillColor = rootTheme === 'dark' ? '#ea3945' : '#c9232d';
  const lineColor = rootTheme === 'dark' ? '#f17882' : '#7d131a';

  const polygonSource = map.getSource(SOURCE_ID);
  if (polygonSource && polygonSource.type === 'geojson') {
    polygonSource.setData(polygonData);
  } else {
    map.addSource(SOURCE_ID, {
      type: 'geojson',
      data: polygonData,
    });

    map.addLayer({
      id: FILL_LAYER_ID,
      type: 'fill',
      source: SOURCE_ID,
      paint: {
        'fill-color': fillColor,
        'fill-opacity': 0.24,
      },
    });

    map.addLayer({
      id: OUTLINE_LAYER_ID,
      type: 'line',
      source: SOURCE_ID,
      paint: {
        'line-color': lineColor,
        'line-width': 1.6,
      },
    });
  }

  const pointSource = map.getSource(POINT_SOURCE_ID);
  if (pointSource && pointSource.type === 'geojson') {
    pointSource.setData(pointData);
    return;
  }

  map.addSource(POINT_SOURCE_ID, {
    type: 'geojson',
    data: pointData,
  });

  map.addLayer({
    id: MARKER_BUBBLE_LAYER_ID,
    type: 'circle',
    source: POINT_SOURCE_ID,
    paint: {
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 10, 6, 12, 10, 14],
      'circle-color': fillColor,
      'circle-opacity': 0.9,
      'circle-stroke-color': rootTheme === 'dark' ? '#ffffff' : '#fff4f4',
      'circle-stroke-width': 1.6,
    },
  });

  map.addLayer({
    id: MARKER_TEXT_LAYER_ID,
    type: 'symbol',
    source: POINT_SOURCE_ID,
    layout: {
      'text-field': ['get', 'markerLabel'],
      'text-size': ['interpolate', ['linear'], ['zoom'], 3, 10, 6, 11, 10, 13],
      'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
      'text-allow-overlap': true,
      'text-ignore-placement': true,
    },
    paint: {
      'text-color': '#ffffff',
      'text-halo-color': rootTheme === 'dark' ? '#691016' : '#7d131a',
      'text-halo-width': 1.1,
    },
  });
}

function toMapFeatureCollections(alerts: Alert[]): { polygons: FeatureCollection; points: FeatureCollection } {
  const polygonFeatures: Feature<Polygon>[] = alerts.map((alert, index) => {
    const markerNumber = index + 1;
    const coordinates = createCirclePolygon(alert.location.lng, alert.location.lat, alert.radius);

    return {
      type: 'Feature',
      properties: {
        id: alert.id,
        type: alert.type,
        description: alert.description,
        radius: alert.radius,
        createdAt: alert.createdAt,
        markerNumber,
        markerLabel: `⚑ ${markerNumber}`,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [coordinates],
      },
    };
  });

  const pointFeatures: Feature<Point>[] = alerts.map((alert, index) => {
    const markerNumber = index + 1;

    return {
      type: 'Feature',
      properties: {
        id: alert.id,
        type: alert.type,
        description: alert.description,
        radius: alert.radius,
        createdAt: alert.createdAt,
        markerNumber,
        markerLabel: `⚑ ${markerNumber}`,
      },
      geometry: {
        type: 'Point',
        coordinates: [alert.location.lng, alert.location.lat],
      },
    };
  });

  return {
    polygons: {
      type: 'FeatureCollection',
      features: polygonFeatures,
    },
    points: {
      type: 'FeatureCollection',
      features: pointFeatures,
    },
  };
}

function formatAlertTime(createdAt: number | null, locale: string): string {
  if (!createdAt) {
    return 'n/a';
  }

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(createdAt));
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

function safeValue(value: unknown): string {
  return String(value ?? 'n/a');
}

function propertyValue(properties: GeoJsonProperties, key: string): unknown {
  if (!properties || !(key in properties)) {
    return null;
  }

  return properties[key];
}
