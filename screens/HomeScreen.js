import React, { useEffect, useState } from 'react';
import { View, Text, Image, TextInput, FlatList, StyleSheet, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MenuItemRow from '../components/MenuItemRow';
import menu from '../data/menu.json';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState(menu.items);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('Profile')} style={{ paddingHorizontal: 12 }}>
          <Text style={{ color: '#2a9d8f', fontWeight: '700' }}>Profile</Text>
        </Pressable>
      )
    });
  }, [navigation]);

  const filtered = items.filter(i =>
    i.title.toLowerCase().includes(query.toLowerCase()) ||
    i.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <FlatList
      ListHeaderComponent={(
        <View>
          <View style={styles.hero}>
            <Image source={require('../assets/hero.jpg')} style={styles.heroImg} />
            <View style={{ flex: 1, paddingLeft: 12 }}>
              <Text style={styles.title}>Little Lemon</Text>
              <Text style={styles.desc}>We serve delicious Mediterranean cuisine with a modern twist.</Text>
            </View>
          </View>
          <TextInput
            style={styles.search}
            placeholder="Search menu..."
            value={query}
            onChangeText={setQuery}
          />
          <Text style={styles.sectionHeader}>Menu</Text>
        </View>
      )}
      data={filtered}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <MenuItemRow item={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  heroImg: { width: 120, height: 120, borderRadius: 8 },
  title: { fontSize: 24, fontWeight: '700' },
  desc: { color: '#444', marginTop: 4 },
  search: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 10 },
  sectionHeader: { fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 8 }
});