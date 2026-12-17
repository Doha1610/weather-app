import { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    onSearch(text);
    setText('');
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Nhập thành phố..."
        placeholderTextColor="rgba(255,255,255,0.6)"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        returnKeyType="search"
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Tìm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: 16 },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginRight: 8,
  },
  button: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});