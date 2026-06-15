import React from 'react';
import { Pressable, Text } from 'react-native';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosComponentes } from '../estilos/componentes';

export default function BotaoPrincipal({
  titulo,
  onPress,
  icone: Icone,
  corIcone = '#111111',
  estilo,
  estiloTexto,
}) {
  const { cores } = useTema();
  const estilos = criarEstilosComponentes(cores);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        estilos.botao,
        { backgroundColor: cores.amarelo, opacity: pressed ? 0.85 : 1 },
        estilo,
      ]}
    >
      {Icone ? <Icone color={corIcone} size={20} strokeWidth={2.3} /> : null}
      <Text style={[estilos.textoBotao, estiloTexto]}>{titulo}</Text>
    </Pressable>
  );
}
