import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const entrar = () => {
    signInWithEmailAndPassword(auth, email, senha)
      .then(() => navigation.replace('Home'))
      .catch(() => Alert.alert("Erro", "Acesso negado."));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MissTake</Text>
      <View style={styles.card}>
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
        <TouchableOpacity style={styles.btn} onPress={entrar}>
          <Text style={styles.btnText}>ENTRAR</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Criar uma conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#BBDEFB', justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFF', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#FFF', padding: 25, borderRadius: 20, elevation: 5 },
  input: { backgroundColor: '#F0F4F8', padding: 15, borderRadius: 10, marginBottom: 15 },
  btn: { backgroundColor: '#42A5F5', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  link: { textAlign: 'center', marginTop: 15, color: '#1976D2' }
});