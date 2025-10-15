import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const sensors = [
  { id: '1', name: 'Node A', ph: 7.3, turbidity: 12, battery: '85%', status: 'Good' },
  { id: '2', name: 'Node B', ph: 6.5, turbidity: 25, battery: '73%', status: 'Warning' },
];

export default function SensorsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensors Overview</Text>
      <FlatList
        data={sensors}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>pH: {item.ph}</Text>
            <Text>Turbidity: {item.turbidity}</Text>
            <Text>Battery: {item.battery}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e6f2ff', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#0066cc', marginBottom: 10, marginTop: 6 },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  name: { fontSize: 16, fontWeight: 'bold', color: '#003366' },
});
