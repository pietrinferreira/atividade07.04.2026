import React from 'react';
import { View, StyleSheet } from 'react-native';
import MeuCabecalho from './components/MeuCabecalho/MeuCabecalho';
import MeuCampoTexto from './components/MeuCampoTexto/MeuCampoTexto';
import MeuBotao from './components/MeuBotao/MeuBotao';

export default function App() {
  return (
    <View style={styles.container}>
      <MeuCabecalho uri_imagem="https://reactnative.dev/img/logo-share.png" />
      
      <View style={styles.formContainer}>
        <MeuCampoTexto label="Email" placeholder="Digite seu email" />
        <MeuCampoTexto label="Senha" placeholder="Digite sua senha" />
        <MeuBotao title="Entrar" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#44464c',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 150,
  },
});