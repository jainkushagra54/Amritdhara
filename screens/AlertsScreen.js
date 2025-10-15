import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const alerts = [
  { id: '1', type: 'Flood', level: 'High', location: 'Sector 5', time: '10:30 AM' },
  { id: '2', type: 'Contamination', level: 'Medium', location: 'Sector 3', time: '9:50 AM' },
];

export default function AlertsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Active Alerts</Text>
      <FlatList
        data={alerts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={[styles.levelBar, item.level === 'High' ? styles.levelHigh : styles.levelMed]} />
            <Text style={styles.name}>{item.type} - {item.level}</Text>
            <Text>Location: {item.location}</Text>
            <Text>Time: {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5f5', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#cc0000', marginBottom: 10, marginTop: 6 },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    position: 'relative',
  },
  levelBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
  levelHigh: { backgroundColor: '#FF3B30' },
  levelMed: { backgroundColor: '#FF9500' },
  name: { fontSize: 16, fontWeight: 'bold', color: '#660000', marginLeft: 8 },
});
