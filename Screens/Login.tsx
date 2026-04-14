import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const fazerLogin = () => {
    signInWithEmailAndPassword(auth, email, senha)
      .then(() => navigation.replace('Home'))
      .catch(() => Alert.alert("Erro", "Email ou senha inválidos."));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🧠 MissTake</Text>
      <Text style={styles.subtitle}>Transformando erros em aprendizado</Text>
      
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />

      <TouchableOpacity style={styles.button} onPress={fazerLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.navigate('RecuperaSenha')}>
        <Text style={styles.link}>Esqueci minha senha</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#263238', justifyContent: 'center', padding: 20 },
  logo: { fontSize: 40, fontWeight: 'bold', color: '#FFB300', textAlign: 'center' },
  subtitle: { color: '#B0BEC5', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: '#FFB300', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#263238', fontWeight: 'bold', fontSize: 18 },
  link: { color: '#FFF', textAlign: 'center', marginTop: 15 }
});