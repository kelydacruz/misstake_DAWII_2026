import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; //
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text } from 'react-native';

import Login from './Screens/Login';
import Register from './Screens/Register';
import Home from './Screens/Home';
import RecuperaSenha from './Screens/RecuperaSenha';
import Sobre from './Screens/Sobre';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  RecuperaSenha: undefined;
  Sobre: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#E3F2FD' },
          headerTintColor: '#1976D2',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={Register} options={{ title: 'Nova Conta' }} />
        <Stack.Screen name="Home"
          component={Home}
          options={({ navigation }) => ({
            title: 'MissTake',
            headerLeft: () => null,
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Sobre')}>
                <Text style={{ fontSize: 26, marginRight: 10, color: '#1976D2' }}>ⓘ</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="Sobre" component={Sobre} options={{ title: 'Sobre' }} />
        <Stack.Screen name="RecuperaSenha" component={RecuperaSenha} options={{ title: 'Recuperar Senha' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}