import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer'; 
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Sobre from './sobre';
import Galeria from './galeria';
import Estilos from './Style/Estilos'
import {drawerStyles} from './Style/Estilos';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#000000" /> 
      < SafeAreaView style = {Estilos.safeAreaViewContainer} >
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="Sobre"
            screenOptions={drawerStyles}
          >
            <Drawer.Screen name = 'Sobre' component={Sobre}
                options={{
                  drawerIcon: ({ color, size}) => (
                    <Ionicons name="information-circle-outline" size={size} color={color}/>
                  )
                }}
            />
            <Drawer.Screen name = 'Fotos' component={Galeria}
                 options={{
                  drawerIcon: ({ color, size}) => (
                    <Ionicons name="image-outline" size={size} color={color}/>
                  )
                }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
