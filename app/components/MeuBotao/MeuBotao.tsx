import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type MeuBotao = {
  title: string;
};

export default function MeuBotao({ title }: MeuBotao) {
  return (
    <TouchableOpacity 
      style={styles.button}
      onPress={() => {}}
      activeOpacity={1}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0084ff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});