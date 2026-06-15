import api from './api';

function pegarPrimeiroNome(email) {
  if (!email) {
    return 'Usuário';
  }

  return email.split('@')[0] || 'Usuário';
}

export async function entrarUsuario({ email, senha }) {
  // Nesta versao simples nao existe backend, mas o Axios ja fica preparado.
  api.defaults.headers.common['ultimo-email'] = email;

  return {
    nomeCompleto: pegarPrimeiroNome(email),
    email,
    senha,
    cpf: '',
    celular: '',
  };
}

export async function cadastrarUsuario(dadosCadastro) {
  // Aqui futuramente poderia entrar: await api.post('/usuarios', dadosCadastro)
  api.defaults.headers.common['ultimo-cadastro'] = dadosCadastro.email;

  return dadosCadastro;
}
