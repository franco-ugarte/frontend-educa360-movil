const RADIO_TIERRA_M = 6371000;

/** Distancia en metros entre dos puntos { latitud, longitud } (haversine). */
export function distanciaMetros(a, b) {
  if (!a || !b) return null;
  const rad = (valor) => (valor * Math.PI) / 180;
  const dLat = rad(b.latitud - a.latitud);
  const dLon = rad(b.longitud - a.longitud);
  const lat1 = rad(a.latitud);
  const lat2 = rad(b.latitud);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * RADIO_TIERRA_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Texto amigable para el botón de distancia. */
export function formatoDistancia(metros) {
  if (metros == null || Number.isNaN(metros)) return 'Ver mi distancia';
  if (metros < 100) return 'Estás a menos de 100 m';
  if (metros < 1000) return `Estás a ${Math.round(metros / 10) * 10} m`;
  return `Estás a ${(metros / 1000).toFixed(1)} km`;
}
