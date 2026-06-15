import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosComponentes } from '../estilos/componentes';

export default function LinhaPerfil({ titulo, descricao, icone: Icone, onPress, children }) {
  const { cores } = useTema();
  const estilos = criarEstilosComponentes(cores);

  return (
    <Pressable onPress={onPress} style={estilos.linhaPerfil}>
      <View style={estilos.ladoEsquerdoPerfil}>
        {Icone ? <Icone color={cores.amarelo} size={20} strokeWidth={2.1} /> : null}

        <View>
          <Text style={estilos.tituloLinhaPerfil}>{titulo}</Text>
          {descricao ? <Text style={estilos.descricaoLinhaPerfil}>{descricao}</Text> : null}
        </View>
      </View>

      {children || <ChevronRight color={cores.amarelo} size={20} strokeWidth={2} />}
    </Pressable>
  );
}
