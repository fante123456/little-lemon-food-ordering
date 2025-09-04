import React, { useState, useEffect } from 'react';
import { View, Text, Image, TextInput, Pressable, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    (async () => {
      const completed = await AsyncStorage.getItem('onboardingComplete');
      if (completed === 'true') {
        navigation.replace('Home');
      }
    })();
  }, []);

  const canContinue = firstName.trim() && lastName.trim() && email.trim();

  const onContinue = async () => {
    await AsyncStorage.multiSet([
      ['firstName', firstName.trim()],
      ['lastName', lastName.trim()],
      ['email', email.trim()],
      ['onboardingComplete', 'true']
    ]);
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
      <Text style={styles.header}>Welcome to Little Lemon</Text>
      <Text style={styles.sub}>Please enter your details to continue.</Text>
      <TextInput placeholder="First name" style={styles.input} value={firstName} onChangeText={setFirstName} />
      <TextInput placeholder="Last name" style={styles.input} value={lastName} onChangeText={setLastName} />
      <TextInput placeholder="Email" keyboardType="email-address" autoCapitalize="none" style={styles.input} value={email} onChangeText={setEmail} />
      <Pressable disabled={!canContinue} onPress={onContinue} style={[styles.button, !canContinue && styles.buttonDisabled]}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  logo: { width: 140, height: 140, marginTop: 48, marginBottom: 16 },
  header: { fontSize: 22, fontWeight: '700' },
  sub: { color: '#555', marginBottom: 16 },
  input: { width: '100%', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: '#2a9d8f', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, marginTop: 8 },
  buttonDisabled: { backgroundColor: '#a8dadc' },
  buttonText: { color: '#fff', fontWeight: '700' }
});