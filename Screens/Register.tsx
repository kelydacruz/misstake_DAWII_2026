import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  Alert, TouchableOpacity, KeyboardAvoidingView, Platform
} from 'react-native';

import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Ícones para manter o padrão (funciona!!)

type RegisterScreenProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export default function Register() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const navigation = useNavigation<RegisterScreenProp>();

  const cadastrar = () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos para continuar.");
      return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
      .then(() => {
        Alert.alert("Sucesso!", "Sua conta MissTake foi criada!");
        navigation.replace('Home');
      })
      .catch((erro) => {
        Alert.alert("Erro", "Não foi possível criar a conta. Verifique se o e-mail é válido ou se a senha tem pelo menos 6 caracteres.");
      });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <MaterialCommunityIcons name="account-plus-outline" size={70} color="#FFF" />
        <Text style={styles.headerTitle}>Nova Conta</Text>
        <Text style={styles.headerSubtitle}>Comece a transformar erros em aprendizados</Text>
      </View>

      <View style={styles.card}>
        {/* Campo de E-mail */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#1976D2" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder='E-mail'
            placeholderTextColor="#90A4AE"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            value={email}
          />
        </View>

        {/* Campo de Senha com Ícone de Olho */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-outline" size={20} color="#1976D2" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder='Senha'
            placeholderTextColor="#90A4AE"
            secureTextEntry={!mostrarSenha}
            onChangeText={setSenha}
            value={senha}
          />
          <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)} style={styles.eyeIcon}>
            <MaterialCommunityIcons 
              name={mostrarSenha ? "eye-off-outline" : "eye-outline"} 
              size={20} 
              color="#42A5F5" 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={cadastrar}>
          <Text style={styles.primaryBtnText}>CRIAR MINHA CONTA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.footerText}>
            Já tem uma conta? <Text style={styles.linkText}>Entrar</Text>
          </Text>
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
    marginBottom: 25
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E3F2FD',
    textAlign: 'center',
    marginTop: 5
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    borderRadius: 15,
    marginBottom: 15,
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
  eyeIcon: {
    padding: 5
  },
  primaryBtn: {
    backgroundColor: '#42A5F5',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1
  },
  secondaryBtn: {
    padding: 10,
    alignItems: 'center'
  },
  footerText: {
    color: '#607D8B',
    fontSize: 14
  },
  linkText: {
    color: '#1976D2',
    fontWeight: 'bold'
  }
});