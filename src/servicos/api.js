import axios from 'axios';

// O Axios fica configurado aqui para quando o app tiver um backend de verdade.
const api = axios.create({
  baseURL: 'https://api-exemplo.com',
  timeout: 3000,
});

export default api;
