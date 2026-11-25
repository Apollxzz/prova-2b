import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Estilos from './Style/Estilos';

export default function ImagemGaleria(props) {
  return (
    <View style={Estilos.containerImagemGaleria}>
      <Image style={[Estilos.imagemgaleria, Estilos.raioborda8]} source={props.caminho} />
      <Text style={[Estilos.corTexto, Estilos.textoimagemgaleria]} numberOfLines={2}>
        {props.nome}
      </Text>
      <Text style={Estilos.subtextoGaleria}>
        {props.local}
      </Text>
      <Text style={Estilos.subtextoGaleria}>
       {props.fone}
      </Text>
    </View>
  );
}