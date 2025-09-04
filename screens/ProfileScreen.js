import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    (async () => {
      const [f, l, e] = await AsyncStorage.multiGet(['firstName', 'lastName', 'email']);
      setFirstName(f?.[1] || '');
      setLastName(l?.[1] || '');
      setEmail(e?.[1] || '');
    })();
  }, []);

  const onLogout = async () => {
    await AsyncStorage.clear();
    navigation.reset({ index: 0, routes: [{ name: 'Onboarding' }] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Profile</Text>
      <View style={styles.card}>
        <Row label="First name" value={firstName} />
        <Row label="Last name" value={lastName} />
        <Row label="Email" value={email} />
      </View>
      <Pressable onPress={onLogout} style={styles.logout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 12, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { color: '#555' },
  value: { fontWeight: '600' },
  logout: { backgroundColor: '#e63946', padding: 12, borderRadius: 8, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: '700' }
});