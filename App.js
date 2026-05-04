import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [saldo, setSaldo] = useState(0);
  const [valor, setValor] = useState('');

  function adicionar() {
    setSaldo(saldo + parseFloat(valor || 0));
    setValor('');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Saldo: R$ {saldo.toFixed(2)}</Text>

      <TextInput
        placeholder="Digite um valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <Button title="Adicionar valor" onPress={adicionar} />
    </View>
  );
}