let mapboxModulePromise: Promise<typeof import('mapbox-gl')> | null = null;
let mapboxCssPromise: Promise<unknown> | null = null;

export async function preloadMapbox(): Promise<typeof import('mapbox-gl')> {
  if (!mapboxModulePromise) {
    mapboxModulePromise = import('mapbox-gl');
  }

  if (!mapboxCssPromise) {
    mapboxCssPromise = import('mapbox-gl/dist/mapbox-gl.css');
  }

  const [mapboxModule] = await Promise.all([mapboxModulePromise, mapboxCssPromise]);
  return mapboxModule;
}
