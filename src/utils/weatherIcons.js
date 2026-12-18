import { MaterialCommunityIcons } from '@expo/vector-icons';

// Map mã API → tên icon trong bộ MaterialCommunityIcons
const ICON_MAP = {
  '01d': 'weather-sunny',
  '01n': 'weather-night',
  '02d': 'weather-partly-cloudy',
  '02n': 'weather-night-partly-cloudy',
  '03d': 'weather-cloudy',
  '03n': 'weather-cloudy',
  '04d': 'weather-cloudy',
  '04n': 'weather-cloudy',
  '09d': 'weather-pouring',
  '09n': 'weather-pouring',
  '10d': 'weather-rainy',
  '10n': 'weather-rainy',
  '11d': 'weather-lightning',
  '11n': 'weather-lightning',
  '13d': 'weather-snowy',
  '13n': 'weather-snowy',
  '50d': 'weather-fog',
  '50n': 'weather-fog',
};

// Trả về TÊN icon (không phải component) để dùng trong <MaterialCommunityIcons name={...} />
export function getWeatherIconName(code) {
  return ICON_MAP[code] || 'weather-cloudy';
}