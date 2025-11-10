import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const cadastrar = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    const usuariosSalvos = await AsyncStorage.getItem('usuarios');
    const lista = usuariosSalvos ? JSON.parse(usuariosSalvos) : [];

    if (lista.some((u: any) => u.email === email)) {
      Alert.alert('Erro', 'Esse email já está em uso.');
      return;
    }

    lista.push({ nome, email, senha });
    await AsyncStorage.setItem('usuarios', JSON.stringify(lista));
    Alert.alert('Sucesso', 'Cadastro realizado!');
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>CADASTRO</Text>
      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <TouchableOpacity style={styles.botao} onPress={cadastrar}>
        <Text style={styles.botaoTexto}>Cadastrar</Text>
      </TouchableOpacity>
      <Text style={styles.link} onPress={() => router.back()}>Voltar</Text>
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
    fontFamily: "Limelight_Regular",
    fontSize: 32, 
    fontWeight: 'bold', 
    marginBottom: 30, 
    textAlign: 'center', 
    color: 'rgba(130, 0, 65, 1)' 
},
  input: { 
    backgroundColor: '#fff', 
    padding: 15, 
    marginVertical: 10, 
    borderRadius: 10, 
    fontSize: 16, 
    borderWidth: 1, 
    borderColor: '#ddd' 
},
  botao: { 
    backgroundColor: 'rgba(130, 0, 65, 1)', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 10 
},
  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 18 
},
  link: { 
    color: 'rgba(130, 0, 65, 1)', 
    textAlign: 'center',
    marginTop: 15, 
    fontSize: 16 
    },
});
