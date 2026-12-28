import { defineConfig } from 'vite';

import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  base: '/Devburguer-INTERFACE-28-12-2026/',
  plugins: [react()],
});

/*  
ESSE CODIGO É PARA GERA UM 
TOKEN DE SEGURANÇA PARA PODER RODAR O PROJETO .
CASO QUEIRA USAR É SO TROCAR O CODIGO ATUAL 
POR ESSE.


import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
 */
