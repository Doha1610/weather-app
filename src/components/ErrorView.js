import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

export default function ErrorView({ message }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>⚠️ {message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: COLORS.error, fontSize: 16 },
});