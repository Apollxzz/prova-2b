import { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Login from './login';
import Sobre from './sobre';
import Galeria from './galeria';
import Dicas from './dicas';
import Estilos, { opcoesNavegacao } from './Style/Estilos';
import { iniciarBancoPets } from './bancopets';

const Drawer = createDrawerNavigator();

export default function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);

  useEffect(() => {
    iniciarBancoPets();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#000000" />
      <SafeAreaView style={Estilos.safeAreaViewContainer}>
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="Login"
            screenOptions={opcoesNavegacao}
          >
            <Drawer.Screen
              name="Login"
              options={{
                title: usuarioLogado ? 'Conta' : 'Login / Cadastro',
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="person-circle-outline" size={size} color={color} />
                ),
              }}
            >
              {(props) => (
                <Login
                  {...props}
                  usuarioLogado={usuarioLogado}
                  onLoginSuccess={(user) => setUsuarioLogado(user)}
                  onLogout={() => setUsuarioLogado(null)}
                />
              )}
            </Drawer.Screen>

            <Drawer.Screen
              name="Fotos"
              options={{
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="image-outline" size={size} color={color} />
                ),
              }}
            >
              {(props) => <Galeria {...props} usuarioLogado={usuarioLogado} />}
            </Drawer.Screen>

            <Drawer.Screen
              name="Dicas"
              component={Dicas}
              options={{
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="paw-outline" size={size} color={color} />
                ),
              }}
            />

            <Drawer.Screen
              name="Sobre"
              component={Sobre}
              options={{
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="information-circle-outline" size={size} color={color} />
                ),
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}