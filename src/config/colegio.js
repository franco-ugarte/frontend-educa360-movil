/**
 * Ubicación del colegio. Si el pin necesita ajustarse, basta con cambiar
 * `latitud` y `longitud`: el mapa, la distancia y "Cómo llegar" se actualizan.
 */
export const COLEGIO = {
  nombre: 'Colegio Nuestra Señora de Monserrat',
  direccion: 'Av. Tomás Valle 1217, San Martín de Porres 15103',
  latitud: -12.01238,
  longitud: -77.07555,
};

/** Región inicial del mini mapa del login. */
export const REGION_COLEGIO = {
  latitude: COLEGIO.latitud,
  longitude: COLEGIO.longitud,
  latitudeDelta: 0.005,
  longitudeDelta: 0.005,
};

/** Ruta en Google Maps; funciona con la app instalada o en el navegador. */
export const URL_COMO_LLEGAR =
  `https://www.google.com/maps/dir/?api=1&destination=${COLEGIO.latitud},${COLEGIO.longitud}` +
  '&travelmode=driving';
