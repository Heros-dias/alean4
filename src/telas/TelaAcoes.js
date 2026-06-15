import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Text, TextInput, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

import { useTema } from '../contextos/TemaContexto';
import { criarEstilosTelas } from '../estilos/telas';

const api = axios.create({
  baseURL: 'https://brapi.dev',
  headers: {
    Authorization: '9oobe6vpNJXo1KgdYbGoGu',
  },
});

export default function TelaAcoes() {
  const { cores } = useTema();
  const estilos = criarEstilosTelas(cores);
  const [busca, setBusca] = useState('');
  const [cotacao, setCotacao] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const buscarCotacao = async (simbolo = 'PETR4') => {
    const ticker = simbolo.trim().toUpperCase() || 'PETR4';

    setCarregando(true);
    setErro('');

    try {
      const resposta = await api.get(`/api/quote/${ticker}`);
      const resultado = resposta?.data?.results?.[0] ?? null;

      if (!resultado) {
        setCotacao(null);
        setErro('Nenhuma cotação encontrada para esse ativo.');
        return;
      }

      setCotacao(resultado);
    } catch (e) {
      setCotacao(null);
      setErro(e?.message || 'Erro ao buscar a cotação.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarCotacao('PETR4');
  }, []);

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

        <Button
          title="Buscar ação"
          onPress={() => buscarCotacao(busca)}
          color={cores.botaoPrimario}
        />

        {carregando && <ActivityIndicator style={{ marginTop: 16 }} color={cores.botaoPrimario} />}

        {erro ? (
          <Text style={{ color: cores.erro || '#d32f2f', marginTop: 12 }}>{erro}</Text>
        ) : null}

        {!carregando && !erro && !cotacao && (
          <Text style={estilos.avisoTela}>Nenhuma cotação carregada ainda.</Text>
        )}

        {cotacao && (
          <View style={{ marginTop: 16, padding: 12, borderRadius: 12, backgroundColor: cores.card || '#111827' }}>
            <Text style={{ color: cores.textoPrincipal, fontSize: 18, fontWeight: '700' }}>
              {cotacao.longName || cotacao.symbol}
            </Text>
            <Text style={{ color: cores.textoSecundario, marginTop: 4 }}>
              Símbolo: {cotacao.symbol}
            </Text>
            <Text style={{ color: cores.textoPrincipal, marginTop: 8, fontSize: 16 }}>
              Preço: R$ {Number(cotacao.regularMarketPrice ?? 0).toFixed(2)}
            </Text>
            <Text style={{ color: cotacao.regularMarketChangePercent >= 0 ? '#22c55e' : '#ef4444', marginTop: 4 }}>
              Variação: {Number(cotacao.regularMarketChangePercent ?? 0).toFixed(2)}%
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
