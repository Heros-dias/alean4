import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { ArrowLeft, IdCard, Lock, Mail, Phone, User } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BotaoPrincipal from '../componentes/BotaoPrincipal';
import CampoTexto from '../componentes/CampoTexto';
import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';
import { cadastrarUsuario } from '../servicos/usuarioServico';

export default function TelaCadastro({ navigation, aoCadastrar }) {
  const { cores } = useTema();
  const estilos = criarEstilosTelas(cores);
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [celular, setCelular] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function fazerCadastro() {
    if (!nomeCompleto || !email || !cpf || !celular || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos do cadastro.');
      return;
    }

    const usuario = await cadastrarUsuario({ nomeCompleto, email, cpf, celular, senha });
    aoCadastrar(usuario);
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView
        style={estilos.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={estilos.conteudoCadastro} keyboardShouldPersistTaps="handled">
          <View style={estilos.cabecalhoCadastro}>
            <Pressable onPress={() => navigation.goBack()} style={estilos.botaoVoltar}>
              <ArrowLeft color={cores.texto} size={24} strokeWidth={2.2} />
            </Pressable>

            <Text style={estilos.tituloAuth}>Abra sua conta</Text>
          </View>

          <CampoTexto
            rotulo="Nome completo"
            valor={nomeCompleto}
            aoMudarTexto={setNomeCompleto}
            placeholder="Digite seu nome completo"
            icone={User}
            autoCapitalize="words"
          />

          <CampoTexto
            rotulo="E-mail"
            valor={email}
            aoMudarTexto={setEmail}
            placeholder="Digite seu e-mail"
            icone={Mail}
            keyboardType="email-address"
          />

          <CampoTexto
            rotulo="CPF"
            valor={cpf}
            aoMudarTexto={setCpf}
            placeholder="Digite seu CPF"
            icone={IdCard}
            keyboardType="numeric"
          />

          <CampoTexto
            rotulo="Celular"
            valor={celular}
            aoMudarTexto={setCelular}
            placeholder="Digite seu celular"
            icone={Phone}
            keyboardType="phone-pad"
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

          <BotaoPrincipal titulo="Começar" onPress={fazerCadastro} estilo={estilos.espacoBotao} />

          <Pressable onPress={() => navigation.goBack()}>
            <Text style={estilos.textoRodape}>
              Já tem uma conta? <Text style={estilos.link}>Entrar</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
