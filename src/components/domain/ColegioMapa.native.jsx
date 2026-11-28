import React, { useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { COLEGIO, REGION_COLEGIO, URL_COMO_LLEGAR } from '../../config/colegio';
import { distanciaMetros, formatoDistancia } from '../../utils/geo';
import { colors } from '../../theme';
import { styles } from '../../styles/ColegioMapa.styles';

/**
 * Tarjeta "Encuéntranos aquí" del login.
 *
 * - Muestra el pin del colegio en un mini mapa no interactivo.
 * - "Cómo llegar" abre Google Maps con la ruta.
 * - "Ver mi distancia" pide ubicación solo al tocarlo y calcula la distancia.
 */
export default function ColegioMapa() {
  const [distancia, setDistancia] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [error, setError] = useState(null);

  const comoLlegar = () => {
    Linking.openURL(URL_COMO_LLEGAR).catch(() => {
      setError('No se pudo abrir la aplicación de mapas.');
    });
  };

  const verDistancia = async () => {
    if (buscando) return;
    setError(null);
    setBuscando(true);
    try {
      const servicios = await Location.hasServicesEnabledAsync();
      if (!servicios) {
        setError('Activa la ubicación del teléfono para calcular la distancia.');
        return;
      }

      const permiso = await Location.requestForegroundPermissionsAsync();
      if (!permiso.granted) {
        setError(
          permiso.canAskAgain
            ? 'No se concedió el permiso de ubicación.'
            : 'La ubicación está bloqueada; actívala en los ajustes del teléfono.'
        );
        return;
      }

      const posicion = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const metros = distanciaMetros(
        {
          latitud: posicion.coords.latitude,
          longitud: posicion.coords.longitude,
        },
        { latitud: COLEGIO.latitud, longitud: COLEGIO.longitud }
      );
      setDistancia(metros);
    } catch {
      setError('No se pudo obtener tu ubicación. Inténtalo de nuevo.');
    } finally {
      setBuscando(false);
    }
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
        style={styles.mapBox}
        activeOpacity={0.9}
        onPress={comoLlegar}
        accessibilityRole="button"
        accessibilityLabel="Ver el colegio en el mapa y abrir la ruta"
      >
        <View style={styles.mapFallback} pointerEvents="none">
          <Ionicons name="location" size={28} color={colors.primary} />
        </View>
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={REGION_COLEGIO}
          scrollEnabled={false}
          zoomEnabled={false}
          pitchEnabled={false}
          rotateEnabled={false}
          toolbarEnabled={false}
          pointerEvents="none"
          liteMode={Platform.OS === 'android'}
        >
          <Marker
            coordinate={{
              latitude: COLEGIO.latitud,
              longitude: COLEGIO.longitud,
            }}
            title={COLEGIO.nombre}
            description={COLEGIO.direccion}
            pinColor={colors.primary}
          />
        </MapView>
        <View style={styles.mapBadge} pointerEvents="none">
          <Ionicons name="school" size={12} color="#FFFFFF" />
          <Text style={styles.mapBadgeText}>Colegio</Text>
        </View>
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
