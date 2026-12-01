import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { Divider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import Estilos from './Style/Estilos';
import { cadastrarUsuario, autenticarUsuario } from './bancopets';

export default function Login({ usuarioLogado, onLoginSuccess, onLogout, navigation }) {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');

  const limparCampos = () => {
    setNome('');
    setEmail('');
    setSenha('');
    setTelefone('');
  };

  const handleSubmit = async () => {
    if (!email.trim() || !senha.trim() || (modoCadastro && !nome.trim())) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios.');
      return;
    }

    try {
      if (modoCadastro) {
        const novoUsuario = await cadastrarUsuario({ nome, email, senha, telefone });
        limparCampos();
        setModoCadastro(false);
        onLoginSuccess(novoUsuario);
        Alert.alert('Conta criada', `Bem-vindo(a), ${novoUsuario.nome}!`);
      } else {
        const usuario = await autenticarUsuario({ email, senha });
        limparCampos();
        onLoginSuccess(usuario);
        Alert.alert('Sessão iniciada', `Olá, ${usuario.nome}!`);
      }
    } catch (erro) {
      Alert.alert('Erro na autenticação', erro.message || 'Não foi possível concluir.');
    }
  };

  return (
    <ScrollView style={Estilos.fundoescuro} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={Estilos.containerTitulo}>
        <Text style={Estilos.textoTitulo}>
          {usuarioLogado ? 'Minha Conta' : modoCadastro ? 'Criar Conta' : 'Entrar'}
        </Text>
      </View>

      <Divider style={Estilos.divisor} />

      {usuarioLogado ? (
        <View style={Estilos.containerForm}>
          <Text style={Estilos.tituloForm}>Sessão Ativa</Text>
          <Text style={Estilos.textinho}>Nome: {usuarioLogado.nome}</Text>
          <Text style={Estilos.textinho}>E-mail: {usuarioLogado.email}</Text>
          {usuarioLogado.telefone ? (
            <Text style={Estilos.textinho}>Telefone: {usuarioLogado.telefone}</Text>
          ) : null}

          <TouchableOpacity
            style={Estilos.botaoAdicionar}
            onPress={() => navigation.navigate('Fotos')}
          >
            <Ionicons name="image-outline" size={20} color="#FFF" />
            <Text style={Estilos.textoBotaoAdicionar}>Ir para Galeria de Pets</Text>
          </TouchableOpacity>

          <TouchableOpacity style={Estilos.botaoSalvar} onPress={onLogout}>
            <Text style={Estilos.textoBotaoSalvar}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={Estilos.containerForm}>
          <Text style={Estilos.tituloForm}>
            {modoCadastro ? 'Cadastre-se para publicar pets' : 'Acesse sua conta'}
          </Text>

          {modoCadastro && (
            <TextInput
              style={Estilos.textimputbusca}
              placeholder="Seu nome completo"
              value={nome}
              onChangeText={setNome}
            />
          )}

          <TextInput
            style={Estilos.textimputbusca}
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={Estilos.textimputbusca}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          {modoCadastro && (
            <TextInput
              style={Estilos.textimputbusca}
              placeholder="Telefone (opcional)"
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
            />
          )}

          <TouchableOpacity style={Estilos.botaoSalvar} onPress={handleSubmit}>
            <Text style={Estilos.textoBotaoSalvar}>
              {modoCadastro ? 'Cadastrar' : 'Entrar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[Estilos.botaoCamera, { marginTop: 12 }]}
            onPress={() => setModoCadastro(!modoCadastro)}
          >
            <Text style={Estilos.textoBotaoCamera}>
              {modoCadastro ? 'Já tenho conta (Fazer Login)' : 'Não tem conta? Cadastre-se'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}