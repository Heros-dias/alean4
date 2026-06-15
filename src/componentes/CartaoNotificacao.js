import React from 'react';
import { Text, View } from 'react-native';
import { Bell } from 'lucide-react-native';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosComponentes } from '../estilos/componentes';

export default function CartaoNotificacao() {
  const { cores } = useTema();
  const estilos = criarEstilosComponentes(cores);

  return (
    <View style={estilos.notificacao}>
      <Bell color={cores.amarelo} size={20} strokeWidth={2} />
      <Text style={estilos.textoNotificacao}>sem notificações</Text>
    </View>
  );
}
