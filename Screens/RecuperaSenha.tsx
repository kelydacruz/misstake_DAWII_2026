import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  Alert, TouchableOpacity, KeyboardAvoidingView, Platform
} from 'react-native';

import { auth } from '../firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Ícones para manter o padrão (funciona!!)

type RecoverScreenProp = NativeStackNavigationProp<RootStackParamList, 'RecuperaSenha'>;

export default function RecuperaSenha() {
  const [email, setEmail] = useState('');
  const navigation = useNavigation<RecoverScreenProp>();

  const recuperarSenha = () => {
    if (!email) {
      Alert.alert("Atenção", "Por favor, digite seu e-mail.");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        Alert.alert("Sucesso!", "Link enviado! Verifique sua caixa de entrada.");
        navigation.goBack();
      })
      .catch((erro) => {
        Alert.alert("Erro", "Não foi possível enviar o link. Verifique o e-mail digitado.");
      });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <MaterialCommunityIcons name="lock-reset" size={80} color="#FFF" />
        <Text style={styles.headerTitle}>Recuperar Acesso</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          Insira seu e-mail abaixo para receber um link de redefinição de senha.
        </Text>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#1976D2" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder='E-mail cadastrado'
            placeholderTextColor="#90A4AE"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            value={email}
          />
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={recuperarSenha}>
          <Text style={styles.primaryBtnText}>ENVIAR LINK</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.secondaryBtnText}>Voltar para o Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BBDEFB',
    justifyContent: 'center',
    padding: 25
  },
  header: {
    alignItems: 'center',
    marginBottom: 30
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  subtitle: {
    textAlign: 'center',
    color: '#607D8B',
    marginBottom: 25,
    fontSize: 15,
    lineHeight: 22
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 15
  },
  inputIcon: {
    marginRight: 10
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    color: '#333',
    fontSize: 16
  },
  primaryBtn: {
    backgroundColor: '#42A5F5',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 10
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1
  },
  secondaryBtn: {
    padding: 12,
    alignItems: 'center'
  },
  secondaryBtnText: {
    color: '#1976D2',
    fontWeight: 'bold',
    fontSize: 14
  }
});