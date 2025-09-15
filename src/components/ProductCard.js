import React from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';

export default function ProductCard({item, onPress}) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{uri: item.thumbnail}} style={styles.img} />
      <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    margin: 8,
    width: '45%',
    elevation: 2,
  },
  img: { width: '100%', height: 110, borderRadius: 10, marginBottom: 6 },
  title: { fontSize: 14, color: '#333', fontWeight: '600' },
  price: { fontSize: 13, color: '#b85c62', marginTop: 4, fontWeight: '700' },
});
