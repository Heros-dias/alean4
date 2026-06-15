import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text } from 'react-native';
import { Lock, Mail } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BotaoPrincipal from '../componentes/BotaoPrincipal';
import CampoTexto from '../componentes/CampoTexto';
import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';
import { entrarUsuario } from '../servicos/usuarioServico';

export default function TelaLogin({ navigation, aoEntrar }) {
  const { cores } = useTema();
  const estilos = criarEstilosTelas(cores);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function fazerLogin() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    const usuario = await entrarUsuario({ email, senha });
    aoEntrar(usuario);
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView
        style={estilos.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={estilos.conteudoLogin} keyboardShouldPersistTaps="handled">
          <Text style={estilos.tituloAuth}>
            Bem-vindo de <Text style={estilos.destaque}>volta</Text>
          </Text>

          <Text style={estilos.textoApoio}>Faça login para acessar sua conta.</Text>

          <CampoTexto
            rotulo="E-mail"
            valor={email}
            aoMudarTexto={setEmail}
            placeholder="Digite seu melhor e-mail"
            icone={Mail}
            keyboardType="email-address"
          />

          <CampoTexto
            rotulo="Senha"
            valor={senha}
            aoMudarTexto={setSenha}
            placeholder="Digite sua senha"
            icone={Lock}
            senha
            mostrarSenha={mostrarSenha}
            aoAlternarSenha={() => setMostrarSenha((valorAtual) => !valorAtual)}
          />

          <BotaoPrincipal titulo="Entrar" onPress={fazerLogin} estilo={estilos.espacoBotao} />

          <Pressable onPress={() => navigation.navigate('Cadastro')}>
            <Text style={estilos.textoRodape}>
              Não tem conta? <Text style={estilos.link}>Criar conta</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
