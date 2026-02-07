import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return;
          }

          if (
            id.includes('@mapbox') ||
            id.includes('geojson-vt') ||
            id.includes('supercluster') ||
            id.includes('kdbush') ||
            id.includes('vt-pbf') ||
            id.includes('/pbf/')
          ) {
            return 'vendor-mapbox-geo';
          }

          if (id.includes('mapbox-gl')) {
            return 'vendor-mapbox-core';
          }

          if (id.includes('firebase')) {
            return 'vendor-firebase';
          }

          if (id.includes('i18next')) {
            return 'vendor-i18n';
          }

          if (
            id.includes('react') ||
            id.includes('scheduler') ||
            id.includes('react-router') ||
            id.includes('@remix-run')
          ) {
            return 'vendor-react';
          }
        },
      },
    },
  },
})
