import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';

export default function TelaAcoes() {
  const { cores } = useTema();
  const estilos = criarEstilosTelas(cores);
  const [busca, setBusca] = useState('');

  return (
    <SafeAreaView style={estilos.tela}>
      <View style={estilos.conteudoApp}>
        <Text style={estilos.tituloTela}>Ações</Text>

        <View style={estilos.busca}>
          <Search color={cores.textoSecundario} size={20} strokeWidth={2} />
          <TextInput
            value={busca}
            onChangeText={setBusca}
            placeholder="Buscar ações"
            placeholderTextColor={cores.placeholder}
            style={estilos.inputBusca}
          />
        </View>

        <Text style={estilos.avisoTela}>Você está na tela de ações.</Text>
      </View>
    </SafeAreaView>
  );
}
