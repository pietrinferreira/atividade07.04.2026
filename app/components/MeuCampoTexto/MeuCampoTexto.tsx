import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

type MeuCampoTexto = {
  label: string;
  placeholder: string;
};

export default function MeuCampoTexto({ label, placeholder }: MeuCampoTexto) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    borderColor: '#093865',
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#093865',
  },
});