import React, { useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLEGIO, URL_COMO_LLEGAR } from '../../config/colegio';
import { distanciaMetros, formatoDistancia } from '../../utils/geo';
import { colors } from '../../theme';
import { styles } from '../../styles/ColegioMapa.styles';

/**
 * Versión web de la tarjeta del colegio. `react-native-maps` no soporta web,
 * así que se muestra un acceso directo a Google Maps y la distancia con la
 * geolocalización del navegador.
 */
export default function ColegioMapa() {
  const [distancia, setDistancia] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [error, setError] = useState(null);

  const comoLlegar = () => {
    Linking.openURL(URL_COMO_LLEGAR).catch(() => {
      setError('No se pudo abrir el mapa.');
    });
  };

  const verDistancia = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setError('Tu navegador no permite obtener la ubicación.');
      return;
    }
    if (buscando) return;
    setError(null);
    setBuscando(true);
    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        setDistancia(
          distanciaMetros(
            {
              latitud: posicion.coords.latitude,
              longitud: posicion.coords.longitude,
            },
            { latitud: COLEGIO.latitud, longitud: COLEGIO.longitud }
          )
        );
        setBuscando(false);
      },
      () => {
        setError('No se concedió el permiso de ubicación.');
        setBuscando(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name="location" size={18} color={colors.primary} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.kicker}>Encuéntranos aquí</Text>
          <Text style={styles.title}>{COLEGIO.nombre}</Text>
          <Text style={styles.address}>{COLEGIO.direccion}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.webMap}
        activeOpacity={0.9}
        onPress={comoLlegar}
        accessibilityRole="button"
        accessibilityLabel="Abrir la ubicación del colegio en Google Maps"
      >
        <Ionicons name="location" size={26} color={colors.primary} />
        <Text style={styles.webMapText}>Toca para abrir la ruta en Google Maps</Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryAction}
          activeOpacity={0.85}
          onPress={comoLlegar}
        >
          <Ionicons name="navigate" size={15} color="#FFFFFF" />
          <Text style={styles.primaryActionText}>Cómo llegar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryAction}
          activeOpacity={0.85}
          onPress={verDistancia}
          disabled={buscando}
        >
          {buscando ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Ionicons name="locate-outline" size={15} color={colors.primary} />
          )}
          <Text style={styles.secondaryActionText} numberOfLines={1}>
            {buscando ? 'Ubicando…' : formatoDistancia(distancia)}
          </Text>
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
