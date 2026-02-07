export function createCirclePolygon(lng: number, lat: number, radiusMeters: number, points = 64): number[][] {
  const earthRadius = 6378137;
  const distance = radiusMeters / earthRadius;
  const latRad = toRadians(lat);
  const lngRad = toRadians(lng);

  const coordinates: number[][] = [];

  for (let i = 0; i <= points; i += 1) {
    const bearing = (2 * Math.PI * i) / points;
    const sinLat = Math.sin(latRad);
    const cosLat = Math.cos(latRad);
    const sinDistance = Math.sin(distance);
    const cosDistance = Math.cos(distance);

    const pointLat = Math.asin(sinLat * cosDistance + cosLat * sinDistance * Math.cos(bearing));
    const pointLng =
      lngRad +
      Math.atan2(
        Math.sin(bearing) * sinDistance * cosLat,
        cosDistance - sinLat * Math.sin(pointLat),
      );

    coordinates.push([toDegrees(pointLng), toDegrees(pointLat)]);
  }

  return coordinates;
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

function toDegrees(value: number): number {
  return (value * 180) / Math.PI;
}
