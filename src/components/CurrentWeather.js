import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getWeatherIconName } from '../utils/weatherIcons';

// Đổi màu chữ tùy nền sáng/tối cho dễ đọc
const TEXT_COLOR = '#FFFFFF';
const MUTED_COLOR = 'rgba(255,255,255,0.75)';

export default function CurrentWeather({ data }) {
  const { name, main, weather, wind } = data;
  const iconName = getWeatherIconName(weather[0].icon);

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{name}</Text>

      {/* Icon vector: truyền name (lấy từ utils) + size + màu */}
      <MaterialCommunityIcons name={iconName} size={96} color={TEXT_COLOR} />

      <Text style={styles.temp}>{Math.round(main.temp)}°C</Text>
      <Text style={styles.desc}>{weather[0].description}</Text>

      <View style={styles.row}>
        <View style={styles.metaBox}>
          <MaterialCommunityIcons name="water-percent" size={16} color={MUTED_COLOR} />
          <Text style={styles.meta}>{main.humidity}%</Text>
        </View>
        <View style={styles.metaBox}>
          <MaterialCommunityIcons name="weather-windy" size={16} color={MUTED_COLOR} />
          <Text style={styles.meta}>{Math.round(wind.speed * 3.6)} km/h</Text>
        </View>
        <View style={styles.metaBox}>
          <MaterialCommunityIcons name="thermometer" size={16} color={MUTED_COLOR} />
          <Text style={styles.meta}>{Math.round(main.feels_like)}°C</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // Nền bán trong suốt để thấy gradient phía sau
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 24,           // bo góc mềm hơn 16 trước đây
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    // Đổ bóng (iOS)
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    // Đổ bóng (Android)
    elevation: 6,
  },
  city: { color: TEXT_COLOR, fontSize: 24, fontWeight: '600' },
  temp: { color: TEXT_COLOR, fontSize: 64, fontWeight: '200', marginVertical: 4 },
  desc: { color: MUTED_COLOR, fontSize: 16, marginBottom: 16, textTransform: 'capitalize' },
  row: { flexDirection: 'row', gap: 20 },
  metaBox: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  meta: { color: MUTED_COLOR, fontSize: 14 },
});