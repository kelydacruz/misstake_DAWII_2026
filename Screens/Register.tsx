import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  Alert, TouchableOpacity
} from 'react-native';

import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type RegisterScreenProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export default function Register() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const navigation = useNavigation<RegisterScreenProp>();

  const cadastrar = () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
      .then(() => {
        Alert.alert("Sucesso!", "Sua conta MissTake foi criada!");
        navigation.replace('Home');
      })
      .catch((erro) => {
        Alert.alert("Erro", "Não foi possível criar a conta. Verifique os dados.");
      });
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>Nova Conta</Text>
        <Text style={styles.subtitle}>
          Comece a transformar seus erros em aprendizados
        </Text>

        <TextInput
          style={styles.input}
          placeholder='E-mail'
          placeholderTextColor="#90A4AE"
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder='Senha'
            placeholderTextColor="#90A4AE"
            secureTextEntry={!mostrarSenha}
            onChangeText={setSenha}
            value={senha}
          />

          <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
            <Text style={styles.showText}>
              {mostrarSenha ? "Ocultar" : "Exibir"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* BOTÃO CADASTRAR - Estilo Azul Pastel */}
        <TouchableOpacity style={styles.primaryBtn} onPress={cadastrar}>
          <Text style={styles.primaryBtnText}>Criar Minha Conta</Text>
        </TouchableOpacity>

        {/* VOLTAR AO LOGIN */}
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.btnText}>Já tenho uma conta</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BBDEFB', // Fundo Azul Pastel
    justifyContent: 'center',
    padding: 20
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1976D2',
    textAlign: 'center',
    marginBottom: 5
  },

  subtitle: {
    textAlign: 'center',
    color: '#607D8B',
    marginBottom: 20,
    fontSize: 14,
    lineHeight: 20
  },

  input: {
    backgroundColor: '#F0F4F8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    color: '#333'
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20
  },

  passwordInput: {
    flex: 1,
    padding: 15,
    color: '#333'
  },

  showText: {
    color: '#42A5F5',
    fontWeight: 'bold',
    fontSize: 12
  },

  primaryBtn: {
    backgroundColor: '#42A5F5',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  primaryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },

  secondaryBtn: {
    padding: 12,
    alignItems: 'center',
    marginTop: 10
  },

  btnText: {
    color: '#90A4AE',
    fontWeight: 'bold'
  }
});