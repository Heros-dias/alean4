import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Bell, CreditCard, WalletCards } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartaoNotificacao from '../componentes/CartaoNotificacao';
import CartaoResumo from '../componentes/CartaoResumo';
import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';

function primeiroNome(nomeCompleto) {
  return nomeCompleto?.trim().split(' ')[0] || 'Usuário';
}

export default function TelaHome({ usuario }) {
  const { cores } = useTema();
  const estilos = criarEstilosTelas(cores);
  const nome = primeiroNome(usuario?.nomeCompleto);

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView contentContainerStyle={estilos.conteudoApp} showsVerticalScrollIndicator={false}>
        <View style={estilos.cabecalhoHome}>
          <View>
            <Text style={estilos.saudacao}>Olá, {nome}</Text>
            <Text style={estilos.subtituloTela}>Resumo da sua conta</Text>
          </View>

          <Pressable style={estilos.botaoIcone}>
            <Bell color={cores.amarelo} size={22} strokeWidth={2} />
          </Pressable>
        </View>

        <CartaoResumo titulo="Patrimônio" valor="R$ 9.821,50" />
        <CartaoResumo titulo="Conta Digital" valor="R$ 0,00" icone={WalletCards} />
        <CartaoResumo titulo="Cartão" subtitulo="Fatura atual" valor="R$ 0,00" icone={CreditCard} />

        <Text style={estilos.tituloSecao}>Notificações</Text>
        <CartaoNotificacao />
      </ScrollView>
    </SafeAreaView>
  );
}
