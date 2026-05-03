import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from 'react-native';

export default function App() {
  const [numeros, setNumeros] = useState<number[]>([]);
  const [quantidade, setQuantidade] = useState('6'); 

  const gerarNumeros = () => {
    let lista: number[] = [];
    
    const qtd = Math.min(Math.max(parseInt(quantidade) || 6, 6), 20);

    while (lista.length < qtd) {
      let n = Math.floor(Math.random() * 60) + 1;
      if (!lista.includes(n)) {
        lista.push(n);
      }
    }

    setNumeros(lista.sort()); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Quantidade de Dezenas</Text>
      
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={quantidade}
        onChangeText={setQuantidade}
        maxLength={2}
      />

      <TouchableOpacity style={styles.botao} onPress={gerarNumeros}>
        <Text style={styles.textoBotao}>SORTEAR</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.lista}>
        {numeros.map((n, index) => (
          <View key={index} style={styles.circulo}>
            <Text>{n}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
  },
  titulo: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: '80%',
    textAlign: 'center',
    fontSize: 24,
    padding: 10,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#ff65de',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
  },
  lista: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  circulo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
});

//criar lista vazia
//enquanto lista tiver menos de 6 números:
    //gerar número aleatório
    //se número NÃO estiver na lista:
        //adicionar na lista
//mostrar lista