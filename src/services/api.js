/* axios faz a conexão com o nosso banco de dados.
lembrando que se for rodar em servidor  trocar para o endereço 
  */

import axios from 'axios';

//porta 3001
export const api = axios.create({
  baseURL: 'http://localhost:3001',
});

/* recebendo token do localstage 
criar configuração para o token validar os carrosel 
e enviando para o backend api em middlewere auth   */

api.interceptors.request.use((config) => {
  const userData = localStorage.getItem('devburguer:userData');

  const token = userData && JSON.parse(userData).token;

  config.headers.authorization = `bearer ${token}`;

  return config;
});
