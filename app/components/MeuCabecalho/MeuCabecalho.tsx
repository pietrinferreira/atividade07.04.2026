import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

type MeuCabecalho = {
  uri_imagem: string;
};

export default function MeuCabecalho({ uri_imagem }: MeuCabecalho) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: uri_imagem }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 120,
    backgroundColor: '#22242c',
    justifyContent: 'center',
    alignItems: 'center',

  },
  image: {
    width: 150,
    height: 100,
  },
});