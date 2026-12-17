import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useWeather } from '../hooks/useWeather';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import ForecastList from '../components/ForecastList';
import LoadingView from '../components/LoadingView';
import ErrorView from '../components/ErrorView';
import { getGradientByIcon } from '../utils/weatherTheme';

export default function HomeScreen() {
  const { current, forecast, loading, error, search } = useWeather();

  // Chọn màu gradient theo icon thời tiết hiện tại; nếu chưa có → mặc định xanh đêm
  const gradientColors = current
    ? getGradientByIcon(current.weather[0].icon)
    : ['#1E1E2E', '#16213E'];

  return (
    <LinearGradient colors={gradientColors} style={styles.gradient}>
      <View style={styles.container}>
        <SearchBar onSearch={search} />
        {loading && <LoadingView />}
        {error && <ErrorView message={error} />}
        {!loading && !error && current && (
          <>
            <CurrentWeather data={current} />
            <ForecastList data={forecast} />
          </>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, padding: 16 },
});