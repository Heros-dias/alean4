import React, { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home, TrendingUp, UserRound } from 'lucide-react-native';

import { ProvedorTema, useTema } from './src/contextos/TemaContexto';
import TelaLogin from './src/telas/TelaLogin';
import TelaCadastro from './src/telas/TelaCadastro';
import TelaHome from './src/telas/TelaHome';
import TelaAcoes from './src/telas/TelaAcoes';
import TelaPerfil from './src/telas/TelaPerfil';

const Pilha = createNativeStackNavigator();
const Abas = createBottomTabNavigator();

// Essa funcao escolhe o icone correto para cada item da toolbar.
function iconeDaAba(nomeDaRota, cor, tamanho) {
  const icones = {
    Home,
    Acoes: TrendingUp,
    Perfil: UserRound,
  };

  const Icone = icones[nomeDaRota] || Home;
  return <Icone color={cor} size={tamanho} strokeWidth={2.2} />;
}

function AbasDoAplicativo({ usuario, aoSair }) {
  const { cores } = useTema();

  return (
    <Abas.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: cores.amarelo,
        tabBarInactiveTintColor: cores.textoSecundario,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarStyle: {
          backgroundColor: cores.cartao,
          borderTopColor: cores.borda,
          borderTopWidth: 1,
          height: 72,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => iconeDaAba(route.name, color, size),
      })}
    >
      <Abas.Screen name="Home" options={{ tabBarLabel: 'Início' }}>
        {(props) => <TelaHome {...props} usuario={usuario} />}
      </Abas.Screen>

      <Abas.Screen name="Acoes" options={{ tabBarLabel: 'Ações' }}>
        {(props) => <TelaAcoes {...props} />}
      </Abas.Screen>

      <Abas.Screen name="Perfil" options={{ tabBarLabel: 'Perfil' }}>
        {(props) => <TelaPerfil {...props} usuario={usuario} aoSair={aoSair} />}
      </Abas.Screen>
    </Abas.Navigator>
  );
}

function Navegacao() {
  const [usuario, setUsuario] = useState(null);
  const { cores, temaEscuro } = useTema();

  // O tema da navegacao acompanha o tema escolhido na tela de perfil.
  const temaDaNavegacao = useMemo(() => {
    const temaBase = temaEscuro ? DarkTheme : DefaultTheme;

    return {
      ...temaBase,
      colors: {
        ...temaBase.colors,
        primary: cores.amarelo,
        background: cores.fundo,
        card: cores.cartao,
        text: cores.texto,
        border: cores.borda,
        notification: cores.amarelo,
      },
    };
  }, [cores, temaEscuro]);

  return (
    <>
      <StatusBar style={temaEscuro ? 'light' : 'dark'} />

      <NavigationContainer theme={temaDaNavegacao}>
        {usuario ? (
          <AbasDoAplicativo usuario={usuario} aoSair={() => setUsuario(null)} />
        ) : (
          <Pilha.Navigator screenOptions={{ headerShown: false }}>
            <Pilha.Screen name="Login">
              {(props) => <TelaLogin {...props} aoEntrar={setUsuario} />}
            </Pilha.Screen>

            <Pilha.Screen name="Cadastro">
              {(props) => <TelaCadastro {...props} aoCadastrar={setUsuario} />}
            </Pilha.Screen>
          </Pilha.Navigator>
        )}
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ProvedorTema>
        <Navegacao />
      </ProvedorTema>
    </SafeAreaProvider>
  );
}
