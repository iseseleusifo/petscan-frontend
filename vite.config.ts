import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: 'client',
  build: {
    outDir: '../dist'
  },
  server: {
    host: true, // allows remote access
    strictPort: true,
    port: 5173,
    allowedHosts: ['.replit.dev'] // ✅ Allow any Replit subdomain
  }
});
