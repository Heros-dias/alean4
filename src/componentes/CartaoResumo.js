import React from 'react';
import { Text, View } from 'react-native';
import { TrendingUp } from 'lucide-react-native';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosComponentes } from '../estilos/componentes';

export default function CartaoResumo({ titulo, subtitulo, valor, icone: Icone }) {
  const { cores } = useTema();
  const estilos = criarEstilosComponentes(cores);
  const IconeFinal = Icone || TrendingUp;

  return (
    <View style={estilos.cartaoResumo}>
      <View style={estilos.topoCartaoResumo}>
        <View>
          <Text style={estilos.tituloCartao}>{titulo}</Text>
          {subtitulo ? <Text style={estilos.subtituloCartao}>{subtitulo}</Text> : null}
        </View>

        <IconeFinal color={cores.amarelo} size={28} strokeWidth={2.1} />
      </View>

      <Text style={estilos.valorCartao}>{valor}</Text>
    </View>
  );
}
