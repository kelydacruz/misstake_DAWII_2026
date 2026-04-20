import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Ícones inclusos no Expo (funciona!!)

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const entrar = () => {
    if (!email || !senha) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }
    signInWithEmailAndPassword(auth, email, senha)
      .then(() => navigation.replace('Home'))
      .catch(() => Alert.alert("Erro", "E-mail ou senha incorretos."));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>MissTake</Text>
        <Text style={styles.subtitle}>Seja bem-vindo(a)!</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#1976D2" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="E-mail" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-outline" size={20} color="#1976D2" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="Senha" 
            secureTextEntry 
            value={senha} 
            onChangeText={setSenha} 
          />
        </View>
        
        <TouchableOpacity style={styles.forgotPass} onPress={() => navigation.navigate('RecuperaSenha')}>
          <Text style={styles.forgotPassText}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={entrar}>
          <Text style={styles.btnText}>ENTRAR</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Não tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.linkText}>Criar conta</Text>
          </TouchableOpacity>
        </View>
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
    marginBottom: 30,
    alignItems: 'center'
  },
  title: { 
    fontSize: 40, 
    fontWeight: 'bold', 
    color: '#FFF', 
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5
  },
  subtitle: {
    fontSize: 16,
    color: '#E3F2FD',
    marginTop: 5
  },
  card: { 
    backgroundColor: '#FFF', 
    padding: 25, 
    borderRadius: 30, 
    // Sombras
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
  forgotPass: {
    alignSelf: 'flex-end',
    marginBottom: 20
  },
  forgotPassText: {
    color: '#1976D2',
    fontSize: 14,
    fontWeight: '500'
  },
  btn: { 
    backgroundColor: '#42A5F5', 
    paddingVertical: 16, 
    borderRadius: 15, 
    alignItems: 'center',
    marginBottom: 20
  },
  btnText: { 
    color: '#FFF', 
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10
  },
  footerText: {
    color: '#607D8B'
  },
  linkText: { 
    color: '#1976D2',
    fontWeight: 'bold'
  }
});