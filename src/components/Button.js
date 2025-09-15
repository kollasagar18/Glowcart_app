import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';

export default function Button({title, onPress, style}) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#b85c62', // rose
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  text: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
