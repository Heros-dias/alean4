import React, { useState } from 'react';
import { ScrollView, Switch, Text, View } from 'react-native';
import { Eye, EyeOff, LogOut, Moon, Sun, UserRound } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BotaoPrincipal from '../componentes/BotaoPrincipal';
import CartaoNotificacao from '../componentes/CartaoNotificacao';
import LinhaPerfil from '../componentes/LinhaPerfil';
import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';

export default function TelaPerfil({ usuario, aoSair }) {
  const { cores, temaEscuro, alternarTema } = useTema();
  const estilos = criarEstilosTelas(cores);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView contentContainerStyle={estilos.conteudoApp} showsVerticalScrollIndicator={false}>
        <Text style={estilos.tituloTela}>Perfil</Text>

        <View style={estilos.cartaoUsuario}>
          <View style={estilos.avatar}>
            <UserRound color={cores.amarelo} size={34} strokeWidth={2} />
          </View>

          <View>
            <Text style={estilos.nomeUsuario}>{usuario?.nomeCompleto || 'Usuário'}</Text>
            <Text style={estilos.emailUsuario}>{usuario?.email || 'email não informado'}</Text>
          </View>
        </View>

        <Text style={estilos.tituloSecao}>Conta</Text>

        <LinhaPerfil
          titulo={mostrarSenha ? 'Esconder senha' : 'Mostrar senha'}
          descricao="Toque para ver a senha cadastrada"
          icone={mostrarSenha ? EyeOff : Eye}
          onPress={() => setMostrarSenha((valorAtual) => !valorAtual)}
        />

        {mostrarSenha ? <Text style={estilos.senhaMostrada}>Senha: {usuario?.senha}</Text> : null}

        <Text style={estilos.tituloSecao}>Notificações</Text>
        <CartaoNotificacao />

        <Text style={estilos.tituloSecao}>Preferências</Text>

        <LinhaPerfil titulo="Tema" descricao={temaEscuro ? 'Escuro' : 'Claro'} icone={temaEscuro ? Moon : Sun}>
          <Switch
            value={temaEscuro}
            onValueChange={alternarTema}
            trackColor={{ false: cores.borda, true: cores.amareloEscuro }}
            thumbColor={temaEscuro ? cores.amarelo : cores.branco}
          />
        </LinhaPerfil>

        <BotaoPrincipal
          titulo="Sair da conta"
          onPress={aoSair}
          icone={LogOut}
          corIcone={cores.amarelo}
          estilo={estilos.botaoSair}
          estiloTexto={estilos.textoSair}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
