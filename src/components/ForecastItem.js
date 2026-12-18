import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getWeatherIconName } from '../utils/weatherIcons';
import { formatDate } from '../utils/formatDate';

export default function ForecastItem({ item }) {
  return (
    <View style={styles.row}>
      <Text style={styles.date}>{formatDate(item.dt)}</Text>
      <MaterialCommunityIcons
        name={getWeatherIconName(item.weather[0].icon)}
        size={32}
        color="#FFFFFF"
      />
      <Text style={styles.temp}>
        {Math.round(item.main.temp_min)}° / {Math.round(item.main.temp_max)}°
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.12)',
    padding: 14,
    borderRadius: 16,
    marginBottom: 8,
  },
  date: { color: '#FFFFFF', width: 80, fontSize: 14 },
  temp: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
});