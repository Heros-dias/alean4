import { StyleSheet } from 'react-native';

export function criarEstilosTelas(cores) {
  return StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: cores.fundo,
    },
    flex: {
      flex: 1,
    },
    conteudoLogin: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: 24,
      paddingVertical: 28,
    },
    conteudoCadastro: {
      flexGrow: 1,
      paddingHorizontal: 24,
      paddingTop: 22,
      paddingBottom: 28,
    },
    conteudoApp: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 18,
    },
    tituloAuth: {
      color: cores.texto,
      fontSize: 28,
      fontWeight: '800',
      marginBottom: 10,
    },
    destaque: {
      color: cores.amarelo,
    },
    textoApoio: {
      color: cores.textoSecundario,
      fontSize: 14,
      lineHeight: 20,
      marginBottom: 36,
    },
    espacoBotao: {
      marginTop: 22,
    },
    textoRodape: {
      color: cores.textoSecundario,
      textAlign: 'center',
      marginTop: 18,
      fontSize: 13,
    },
    link: {
      color: cores.amarelo,
      fontWeight: '800',
    },
    cabecalhoCadastro: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 24,
    },
    botaoVoltar: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
    },
    cabecalhoHome: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 26,
    },
    saudacao: {
      color: cores.texto,
      fontSize: 24,
      fontWeight: '800',
    },
    subtituloTela: {
      color: cores.textoSecundario,
      fontSize: 13,
      marginTop: 6,
    },
    tituloSecao: {
      color: cores.texto,
      fontSize: 16,
      fontWeight: '800',
      marginBottom: 10,
      marginTop: 8,
    },
    botaoIcone: {
      width: 42,
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      backgroundColor: cores.cartao,
      borderColor: cores.borda,
      borderWidth: 1,
    },
    tituloTela: {
      color: cores.texto,
      fontSize: 24,
      fontWeight: '800',
      marginBottom: 18,
    },
    busca: {
      minHeight: 52,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: cores.borda,
      backgroundColor: cores.input,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      gap: 10,
      marginBottom: 22,
    },
    inputBusca: {
      flex: 1,
      color: cores.texto,
      fontSize: 14,
    },
    avisoTela: {
      color: cores.textoSecundario,
      fontSize: 15,
      lineHeight: 22,
    },
    cartaoUsuario: {
      backgroundColor: cores.cartao,
      borderColor: cores.borda,
      borderWidth: 1,
      borderRadius: 8,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      marginBottom: 22,
    },
    avatar: {
      width: 66,
      height: 66,
      borderRadius: 33,
      borderWidth: 2,
      borderColor: cores.amarelo,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nomeUsuario: {
      color: cores.texto,
      fontSize: 18,
      fontWeight: '800',
    },
    emailUsuario: {
      color: cores.textoSecundario,
      fontSize: 13,
      marginTop: 4,
    },
    senhaMostrada: {
      color: cores.amarelo,
      fontSize: 14,
      fontWeight: '700',
      marginBottom: 12,
      marginTop: -2,
    },
    botaoSair: {
      marginTop: 10,
      borderWidth: 1,
      borderColor: cores.borda,
      backgroundColor: cores.cartao,
    },
    textoSair: {
      color: cores.amarelo,
    },
  });
}
