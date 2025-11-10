import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function Dashboard() {
  const [usuario, setUsuario] = useState<any>(null);
  const [produtos, setProdutos] = useState<any[]>([]);

  const buscarUsuario = async () => {
    const value = await AsyncStorage.getItem('usuarioLogado');
    if (value) setUsuario(JSON.parse(value));
  };

  const buscarApi = async () => {
    const dados = await fetch('https://fakestoreapi.com/products');
    const json = await dados.json();
    setProdutos(json);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('usuarioLogado');
    router.replace('/');
  };

  useEffect(() => {
    buscarUsuario();
    buscarApi();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Olá, {usuario?.nome}</Text>
      <TouchableOpacity style={styles.botaoLogout} onPress={logout}>
        <Text style={styles.botaoTexto}>Sair</Text>
      </TouchableOpacity>
      <FlatList
        contentContainerStyle={{ paddingBottom: 50 }}
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push({ pathname: '/detalhes', params: item })}>
            <Image source={{ uri: item.image }} style={styles.imagem} />
            <Text style={styles.nome}>{item.title}</Text>
            <Text style={styles.preco}>R$ {item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15, 
    backgroundColor: '#f9f9f9' 
  },
  titulo: { 
    fontFamily: "Limelight_Regular",
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 10, 
    color: 'rgba(130, 0, 65, 1)' 
  },
  botaoLogout: { 
    backgroundColor: 'rgba(130, 0, 65, 1)', 
    padding: 10, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginBottom: 10 
  },
  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
  card: { 
    backgroundColor: '#fff', 
    marginVertical: 5, 
    borderRadius: 10, 
    padding: 10, 
    alignItems: 'center', 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowOffset: { width: 0, height: 2 }, 
    shadowRadius: 5, 
    elevation: 3 
  },
  imagem: { 
    width: 150, 
    height: 150, 
    resizeMode: 'contain', 
    marginBottom: 5 
  },
  nome: { 
    color: 'rgba(130, 0, 65, 1)' ,
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 5 
  },
  preco: { 
    fontSize: 16, 
    color: '#333' 
  },
});
