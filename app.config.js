// Configuración dinámica: app.json no puede leer variables de entorno.
// La API key se inyecta en EAS como GOOGLE_MAPS_API_KEY (visibility: sensitive).
const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;

export default ({ config }) => ({
  ...config,
  plugins: googleMapsApiKey
    ? [
        ...(config.plugins || []),
        [
          'react-native-maps',
          {
            androidGoogleMapsApiKey: googleMapsApiKey,
          },
        ],
      ]
    : config.plugins,
});
