import {View, Text, ScrollView} from "react-native";
import Estilos from './Style/Estilos';

export default function Sobre(){
  return(
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={Estilos.titulozao}> SOBRE O PROJETO: </Text>
      <View style ={Estilos.barra}/>
      <Text style={Estilos.textinho}>
      Este projeto é uma iniciativa para que as pessoas possam postar fotos de seus pets desaparecidos ou dos pets que foram encontrados na rua e que podem ter dono.</Text>
      <Text style={Estilos.textinho}>
      Nosso objetivo é aproximar tutores que perderam seus animais de pessoas que os encontraram, facilitando o reencontro e garantindo a segurança dos pets em Bauru!</Text>
      <Text style={Estilos.textinho}>
      Na aba Fotos você poderá conferir todos os animais cadastrados.
      </Text>
      <Text style={Estilos.textinho}>
      Caso encontre algum animalzinho perdido ou queira relatar o desaparecimento do seu, entre em contato conosco pelo telefone: 55 14 98763-8732
      </Text>
      </ScrollView>
  );
}