import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const entrar = async () => {
    const usuariosSalvos = await AsyncStorage.getItem('usuarios');
    const listaUsuarios = usuariosSalvos ? JSON.parse(usuariosSalvos) : [];
    const usuarioEncontrado = listaUsuarios.find((u: any) => u.email === email && u.senha === senha);

    if (usuarioEncontrado) {
      await AsyncStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));
      router.push('/dashboard');
    } else {
      Alert.alert('Erro', 'Email ou senha incorretos.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>LOGIN</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
      <Text style={styles.link} onPress={() => router.push('/cadastro')}>Não tem cadastro? Cadastre-se!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    padding: 20, 
    backgroundColor: '#f9f9f9' 
  },
  titulo: { 
    fontSize: 32, 
    fontFamily: "Limelight_Regular",
    fontWeight: 'bold', 
    marginBottom: 30, 
    textAlign: 'center', 
    color: 'rgba(130, 0, 65, 1)' 
  },
  input: { 
    backgroundColor: '#fff', 
    padding: 15, marginVertical: 10, 
    borderRadius: 10, fontSize: 16, 
    borderWidth: 1, 
    borderColor: '#ddd' },
  botao: { 
    fontFamily: "Limelight_Regular",
    backgroundColor: 'rgba(130, 0, 65, 1)', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 10 },
  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 18 },
  link: { 
    color: 'rgba(130, 0, 65, 1)', 
    textAlign: 'center', 
    marginTop: 15, 
    fontSize: 16 },
});
