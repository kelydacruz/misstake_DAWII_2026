import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  Alert, TouchableOpacity
} from 'react-native';

import { auth } from '../firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type RecoverScreenProp = NativeStackNavigationProp<RootStackParamList, 'RecuperaSenha'>;

export default function RecuperaSenha() {
  const [email, setEmail] = useState('');
  const navigation = useNavigation<RecoverScreenProp>();

  const recuperarSenha = () => {
    if (!email) {
      Alert.alert("Atenção", "Digite seu e-mail.");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        Alert.alert("Sucesso!", "Link enviado! Verifique seu e-mail.");
        navigation.goBack();
      })
      .catch((erro) => {
        Alert.alert("Erro", "Não foi possível enviar o link. Verifique o e-mail digitado.");
      });
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        {/* Título com o símbolo solicitado */}
        <Text style={styles.title}>🛈 Recuperar Acesso</Text>
        <Text style={styles.subtitle}>
          Enviaremos um link de redefinição para o seu e-mail
        </Text>

        <TextInput
          style={styles.input}
          placeholder='E-mail cadastrado'
          placeholderTextColor="#90A4AE"
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />

        {/* BOTÃO ENVIAR - Estilo Azul Pastel */}
        <TouchableOpacity style={styles.primaryBtn} onPress={recuperarSenha}>
          <Text style={styles.primaryBtnText}>Enviar Link</Text>
        </TouchableOpacity>

        {/* VOLTAR */}
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.btnText}>Cancelar</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BBDEFB', // Azul Pastel de fundo (igual ao Login)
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976D2', // Azul padrão do tema
    textAlign: 'center',
    marginBottom: 10
  },

  subtitle: {
    textAlign: 'center',
    color: '#607D8B',
    marginBottom: 20,
    lineHeight: 20
  },

  input: {
    backgroundColor: '#F0F4F8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    color: '#333'
  },

  primaryBtn: {
    backgroundColor: '#42A5F5', // Azul pastel do botão principal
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