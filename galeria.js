import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import Estilos from './Style/Estilos'; 
import { useState } from 'react';
import { Divider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import ImagemGaleria from './imagemgaleria';

const dadosIniciais = [];

export default function Galeria() {
  const [imagens, setImagens] = useState(dadosIniciais);
  const [busca, setBusca] = useState("");
  const [exibirForm, setExibirForm] = useState(false);

  const [novoNome, setNovoNome] = useState("");
  const [novoLocal, setNovoLocal] = useState("");
  const [novoFone, setNovoFone] = useState("");
  const [fotoCamera, setFotoCamera] = useState(null);

  const abrirCamera = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (permissao.granted === false) {
      Alert.alert("Permissão necessária", "Você precisa permitir o acesso à câmera para tirar fotos do pet.");
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 4],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFotoCamera({ uri: resultado.assets[0].uri });
    }
  };

  const adicionarPet = () => {
    if (!novoNome || !novoLocal || !novoFone) {
      Alert.alert("Atenção", "Por favor, preencha todos os campos!");
      return;
    }

    const novoItem = {
      nome: novoNome,
      local: novoLocal,
      fone: novoFone,
      imagem: fotoCamera ? fotoCamera : require("./caramelo.jpeg")
    };

    setImagens([novoItem, ...imagens]);
    setNovoNome("");
    setNovoLocal("");
    setNovoFone("");
    setFotoCamera(null);
    setExibirForm(false);
  };

  const imagensFiltradas = imagens.filter(item => 
    item.nome.toLowerCase().includes(busca.toLowerCase()) ||
    item.local.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <ScrollView style={Estilos.fundoescuro} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={Estilos.containerTitulo}>
        <Text style={Estilos.textoTitulo}>Galeria de Pets</Text>
      </View>

      <Divider style={Estilos.divisor} />

      <TouchableOpacity 
        style={styles.botaoAdicionar} 
        onPress={() => setExibirForm(!exibirForm)}
      >
        <Ionicons name={exibirForm ? "close-circle-outline" : "add-circle-outline"} size={22} color="#FFF" />
        <Text style={styles.textoBotaoAdicionar}>
          {exibirForm ? "Cancelar Cadastro" : "Cadastrar Pet Perdido / Achado"}
        </Text>
      </TouchableOpacity>

      {exibirForm && (
        <View style={styles.containerForm}>
          <Text style={styles.tituloForm}>Novo Registro</Text>

          <TouchableOpacity style={styles.botaoCamera} onPress={abrirCamera}>
            <Ionicons name="camera" size={24} color="#F28322" />
            <Text style={styles.textoBotaoCamera}>
              {fotoCamera ? "Tirar Outra Foto" : "Abrir Câmera e Tirar Foto"}
            </Text>
          </TouchableOpacity>

          {fotoCamera && (
            <Image source={fotoCamera} style={styles.previewFoto} />
          )}

          <TextInput
            style={Estilos.textimputbusca}
            placeholder="Nome / Status (Ex: Rex - Achado)"
            value={novoNome}
            onChangeText={setNovoNome}
          />
          <TextInput
            style={Estilos.textimputbusca}
            placeholder="Bairro / Local visto"
            value={novoLocal}
            onChangeText={setNovoLocal}
          />
          <TextInput
            style={Estilos.textimputbusca}
            placeholder="Telefone para contato"
            value={novoFone}
            onChangeText={setNovoFone}
            keyboardType="phone-pad"
          />

          <TouchableOpacity style={styles.botaoSalvar} onPress={adicionarPet}>
            <Text style={styles.textoBotaoSalvar}>Publicar na Galeria</Text>
          </TouchableOpacity>
        </View>
      )}

      <TextInput
        style={Estilos.textimputbusca}
        placeholder="Buscar por nome, status ou bairro..."
        value={busca}
        onChangeText={(novoTexto) => setBusca(novoTexto)}
      />

      <View style={Estilos.containerGaleria}>
        {imagensFiltradas.length > 0 ? (
          imagensFiltradas.map((item, index) => (
            <ImagemGaleria
              key={index}
              nome={item.nome}
              caminho={item.imagem}
              local={item.local}
              fone={item.fone}
            />
          ))
        ) : (
          <Text style={{ textAlign: 'center', color: '#2D2D2D', marginTop: 30, fontSize: 16 }}>
            Nenhum pet cadastrado no momento. Clique em "Cadastrar Pet Perdido / Achado" acima!
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  botaoAdicionar: {
    flexDirection: 'row',
    backgroundColor: "#F28322",
    marginHorizontal: 15,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    elevation: 3,
    gap: 8,
  },
  textoBotaoAdicionar: {
    color: "#FFFFFF",
    fontWeight: 'bold',
    fontSize: 16,
  },
  containerForm: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F28322",
    elevation: 4,
  },
  tituloForm: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#2D2D2D',
  },
  botaoCamera: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5EC',
    borderWidth: 1.5,
    borderColor: '#F28322',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 15,
    marginBottom: 10,
    gap: 10,
  },
  textoBotaoCamera: {
    color: '#F28322',
    fontWeight: 'bold',
    fontSize: 15,
  },
  previewFoto: {
    width: 120,
    height: 120,
    borderRadius: 12,
    alignSelf: 'center',
    marginVertical: 10,
  },
  botaoSalvar: {
    backgroundColor: "#2D2D2D",
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 15,
    marginTop: 10,
  },
  textoBotaoSalvar: {
    color: "#FFFFFF",
    fontWeight: 'bold',
    fontSize: 16,
  }
});