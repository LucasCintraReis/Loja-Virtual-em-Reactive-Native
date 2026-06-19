import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const CheckoutScreen = ({ navigation }) => {
  const { cart } = useContext(CartContext);
  const { isLoggedIn } = useContext(AuthContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [form, setForm] = useState({
    nome: '',
    endereco: '',
    cep: '',
    telefone: '',
  });

  const handleConfirm = () => {
    if (!isLoggedIn) {
      Alert.alert(
        "⚠️ Cadastro Necessário!",
        "Cadastre-se no site para efetuar uma compra.",
        [
          { text: "Cadastrar", onPress: () => navigation.navigate('Login') },
          { text: "Talvez mais tarde", style: "cancel" }
        ]
      );
      return;
    }

    if (!form.nome || !form.endereco || !form.cep) {
      Alert.alert("Erro", "Preencha os campos obrigatórios");
      return;
    }

    Alert.alert("Pedido Confirmado!", "Obrigado por comprar na Alonso's Store!", [
      { text: "OK", onPress: () => navigation.navigate('Main') }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Finalizar Compra</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome Completo *</Text>
        <TextInput 
          style={styles.input} 
          value={form.nome} 
          onChangeText={(text) => setForm({...form, nome: text})} 
          placeholder="Seu nome completo"
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>Endereço *</Text>
        <TextInput 
          style={styles.input} 
          value={form.endereco} 
          onChangeText={(text) => setForm({...form, endereco: text})} 
          placeholder="Rua, número, bairro"
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>CEP *</Text>
        <TextInput 
          style={styles.input} 
          value={form.cep} 
          onChangeText={(text) => setForm({...form, cep: text})} 
          keyboardType="numeric"
          placeholder="00000-000"
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput 
          style={styles.input} 
          value={form.telefone} 
          onChangeText={(text) => setForm({...form, telefone: text})} 
          keyboardType="phone-pad"
          placeholder="(00) 00000-0000"
          placeholderTextColor="#666"
        />
      </View>

      <View style={styles.summary}>
        <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>CONFIRMAR PEDIDO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  form: { marginBottom: 20 },
  label: { color: '#aaa', marginBottom: 5, marginTop: 10 },
  input: { 
    backgroundColor: '#1e1e1e', 
    color: '#fff', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 10 
  },
  summary: { 
    backgroundColor: '#1e1e1e', 
    padding: 20, 
    borderRadius: 12, 
    marginVertical: 20 
  },
  total: { 
    color: '#E30613', 
    fontSize: 22, 
    fontWeight: 'bold', 
    textAlign: 'center' 
  },
  confirmButton: { 
    backgroundColor: '#E30613', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center' 
  },
  confirmButtonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});

export default CheckoutScreen;