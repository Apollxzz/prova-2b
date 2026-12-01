import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import Estilos from './Style/Estilos';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Divider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import ImagemGaleria from './imagemgaleria';
import { listarPetsBanco, inserirPetBanco } from './bancopets';

const dadosIniciais = [];

export default function Galeria({ usuarioLogado }) {
  const [imagens, setImagens] = useState(dadosIniciais);
  const [busca, setBusca] = useState('');
  const [exibirForm, setExibirForm] = useState(false);

  const [novoNome, setNovoNome] = useState('');
  const [novoLocal, setNovoLocal] = useState('');
  const [novoFone, setNovoFone] = useState('');
  const [fotoCamera, setFotoCamera] = useState(null);

  const carregarPets = useCallback(async () => {
    try {
      const registros = await listarPetsBanco();
      const formatados = registros.map((pet) => ({
        nome: pet.nome,
        local: pet.local,
        fone: pet.fone,
        imagem: pet.foto_uri ? { uri: pet.foto_uri } : require('./caramelo.jpeg'),
      }));
      setImagens(formatados);
    } catch (erro) {
      console.error('ERRO AO CARREGAR PETS:', erro);
      Alert.alert('Erro ao carregar', erro?.message || String(erro));
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarPets();
    }, [carregarPets])
  );

  const abrirCamera = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (permissao.granted === false) {
      Alert.alert('Permissão necessária', 'Você precisa permitir o acesso à câmera para tirar fotos do pet.');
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

  const escolherDaGaleria = async () => {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissao.granted === false) {
      Alert.alert('Permissão necessária', 'Você precisa permitir o acesso à galeria para escolher uma foto do pet.');
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 4],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFotoCamera({ uri: resultado.assets[0].uri });
    }
  };

  const adicionarPet = async () => {
    if (!novoNome.trim() || !novoLocal.trim() || !novoFone.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos!');
      return;
    }

    try {
      await inserirPetBanco({
        nome: novoNome.trim(),
        local: novoLocal.trim(),
        fone: novoFone.trim(),
        fotoUri: fotoCamera ? fotoCamera.uri : null,
        usuarioId: usuarioLogado ? usuarioLogado.id : null,
      });

      await carregarPets();
      setNovoNome('');
      setNovoLocal('');
      setNovoFone('');
      setFotoCamera(null);
      setExibirForm(false);
    } catch (erro) {
      console.error('ERRO AO INSERIR PET:', erro);
      Alert.alert('Erro ao salvar', erro?.message || String(erro));
    }
  };

  const imagensFiltradas = imagens.filter(
    (item) =>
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
        style={Estilos.botaoAdicionar}
        onPress={() => setExibirForm(!exibirForm)}
      >
        <Ionicons name={exibirForm ? 'close-circle-outline' : 'add-circle-outline'} size={22} color="#FFF" />
        <Text style={Estilos.textoBotaoAdicionar}>
          {exibirForm ? 'Cancelar Cadastro' : 'Cadastrar Pet Perdido / Achado'}
        </Text>
      </TouchableOpacity>

      {exibirForm && (
        <View style={Estilos.containerForm}>
          <Text style={Estilos.tituloForm}>Novo Registro</Text>

          <TouchableOpacity style={Estilos.botaoCamera} onPress={abrirCamera}>
            <Ionicons name="camera" size={24} color="#F28322" />
            <Text style={Estilos.textoBotaoCamera}>
              {fotoCamera ? 'Tirar Outra Foto' : 'Abrir Câmera e Tirar Foto'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={Estilos.botaoCamera} onPress={escolherDaGaleria}>
            <Ionicons name="images" size={24} color="#F28322" />
            <Text style={Estilos.textoBotaoCamera}>
              {fotoCamera ? 'Escolher Outra da Galeria' : 'Escolher Foto da Galeria'}
            </Text>
          </TouchableOpacity>

          {fotoCamera && (
            <Image source={fotoCamera} style={Estilos.previewFoto} />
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

          <TouchableOpacity style={Estilos.botaoSalvar} onPress={adicionarPet}>
            <Text style={Estilos.textoBotaoSalvar}>Publicar na Galeria</Text>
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