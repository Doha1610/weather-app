import { useState, useCallback } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../api/weatherApi';

export function useWeather() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const [cur, fore] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);
      setCurrent(cur);
      // Lấy 1 dự báo/ngày (API trả 3h/lần → lọc theo ngày)
      const daily = fore.list.filter((_, i) => i % 8 === 0).slice(0, 5);
      setForecast(daily);
    } catch (e) {
      setError(e.message);
      setCurrent(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { current, forecast, loading, error, search };
}