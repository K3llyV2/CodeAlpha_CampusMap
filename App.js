import { View, StyleSheet } from 'react-native';
import Mapbox from '@rnmapbox/maps';

// Set Mapbox access token from environment variable
const MAPBOX_TOKEN = process.env.MAPBOX_ACCESS_TOKEN || '';
Mapbox.setAccessToken(MAPBOX_TOKEN);

export default function App() {
  return (
    <View style={styles.container}>
      <Mapbox.MapView style={styles.map} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
