import { View, Text, ScrollView } from 'react-native';
import { Divider } from 'react-native-paper';
import Estilos from './Style/Estilos';

export default function Dicas() {
  return (
    <ScrollView style={Estilos.fundoescuro} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={Estilos.containerTitulo}>
        <Text style={Estilos.textoTitulo}>Dicas de Resgate</Text>
      </View>

      <Divider style={Estilos.divisor} />

      <Text style={Estilos.textinho}>
        • Aproxime-se com calma e evite gestos bruscos caso o animal esteja assustado.
      </Text>
      <Text style={Estilos.textinho}>
        • Ofereça água fresca e verifique se há coleira, plaquinha de identificação ou ferimentos.
      </Text>
      <Text style={Estilos.textinho}>
        • Tire uma foto nítida, informe o bairro ou ponto de referência e registe na aba Fotos.
      </Text>
      <Text style={Estilos.textinho}>
        • Em casos de emergência veterinária ou risco no trânsito, procure apoio local rapidamente.
      </Text>
    </ScrollView>
  );
}