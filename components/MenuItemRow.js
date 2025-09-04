import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MenuItemRow({ item }) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
      </View>
      <Text style={styles.price}>€{item.price.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: { fontSize: 16, fontWeight: '600' },
  summary: { color: '#555', marginTop: 2 },
  price: { fontSize: 14, fontWeight: '600' }
});