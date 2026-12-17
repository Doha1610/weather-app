const WEATHER_API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

if (!WEATHER_API_KEY) {
  console.warn('⚠️ Thiếu EXPO_PUBLIC_WEATHER_API_KEY trong file .env');
}

export async function fetchCurrentWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric&lang=vi`
  );
  if (!res.ok) {
    if (res.status === 404) throw new Error('Không tìm thấy thành phố');
    if (res.status === 401) throw new Error('API key không hợp lệ');
    throw new Error('Không thể lấy dữ liệu thời tiết');
  }
  return res.json();
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric&lang=vi`
  );
  if (!res.ok) {
    if (res.status === 404) throw new Error('Không tìm thấy thành phố');
    if (res.status === 401) throw new Error('API key không hợp lệ');
    throw new Error('Không thể lấy dự báo');
  }
  return res.json();
}