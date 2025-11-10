import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function Detalhes() {
  const produto = useLocalSearchParams();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: produto.image as string }} style={styles.imagem} />
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text style={styles.categoria}>Categoria: {produto.category}</Text>
      <Text style={styles.preco}>R$ {produto.price}</Text>
      <Text style={styles.descricao}>{produto.description}</Text>
      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.botaoTexto}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 20, 
    alignItems: 'center', 
    backgroundColor: '#f9f9f9' 
  },
  imagem: {
    width: 200, 
    height: 200, 
    resizeMode: 'contain', 
    marginBottom: 20 
  },
  titulo: { 
    fontFamily: "Limelight_Regular",
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center',
    marginBottom: 10, 
    color: 'rgba(130, 0, 65, 1)' 
  },
  categoria: { 
    fontSize: 16, 
    color: '#555', 
    marginBottom: 5 
  },
  preco: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: 'rgba(130, 0, 65, 1)', 
    marginBottom: 10 
  },
  descricao: { 
    fontSize: 16, 
    color: '#333', 
    textAlign: 'center', 
    marginBottom: 20 
  },
  botao: { 
    backgroundColor: 'rgba(130, 0, 65, 1)', 
    padding: 12, 
    borderRadius: 10 
  },
  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
});
