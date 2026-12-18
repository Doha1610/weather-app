import { View, Text, FlatList, StyleSheet } from 'react-native';
import ForecastItem from './ForecastItem';
import { COLORS } from '../constants/colors';

export default function ForecastList({ data }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dự báo 5 ngày</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.dt.toString()}
        renderItem={({ item }) => <ForecastItem item={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { color: COLORS.text, fontSize: 18, fontWeight: '600', marginBottom: 8 },
});