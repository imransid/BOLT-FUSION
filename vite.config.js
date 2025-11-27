import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for a React project. The React plugin enables
// JSX transformation and fast refresh during development.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
});
