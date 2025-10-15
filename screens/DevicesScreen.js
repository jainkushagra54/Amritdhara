import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DevicesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Device Management</Text>
      <Text style={{ marginBottom: 8 }}>Status: Connected to ESP32</Text>

      {/* Pair New Device removed as requested */}
      <TouchableOpacity style={[styles.button, { backgroundColor: '#FF3B30' }]}>
        <Text style={styles.buttonText}>Disconnect</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f9ff', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#0066cc', marginBottom: 10, marginTop: 6 },
  button: { backgroundColor: '#0066cc', padding: 12, borderRadius: 12, marginVertical: 6, alignItems: 'center' },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
});
