import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosComponentes } from '../estilos/componentes';

export default function CampoTexto({
  rotulo,
  valor,
  aoMudarTexto,
  placeholder,
  icone: Icone,
  senha = false,
  mostrarSenha = false,
  aoAlternarSenha,
  keyboardType = 'default',
  autoCapitalize = 'none',
}) {
  const { cores } = useTema();
  const estilos = criarEstilosComponentes(cores);
  const senhaEscondida = senha && !mostrarSenha;

  return (
    <View style={estilos.blocoCampo}>
      <Text style={estilos.rotuloCampo}>{rotulo}</Text>

      <View style={estilos.caixaCampo}>
        {Icone ? <Icone color={cores.textoSecundario} size={20} strokeWidth={2} /> : null}

        <TextInput
          value={valor}
          onChangeText={aoMudarTexto}
          placeholder={placeholder}
          placeholderTextColor={cores.placeholder}
          style={estilos.input}
          secureTextEntry={senhaEscondida}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />

        {senha ? (
          <Pressable onPress={aoAlternarSenha} style={estilos.botaoOlho}>
            {mostrarSenha ? (
              <EyeOff color={cores.amarelo} size={20} strokeWidth={2} />
            ) : (
              <Eye color={cores.amarelo} size={20} strokeWidth={2} />
            )}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
