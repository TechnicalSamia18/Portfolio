import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'

// Bundles the real site into ONE html file for quick previewing (no install, no server).
// next/link and next/navigation are replaced by tiny hash-router versions.
export default defineConfig({
  root: __dirname,
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: [
      { find: 'next/link', replacement: path.resolve(__dirname, 'shims/link.tsx') },
      { find: 'next/navigation', replacement: path.resolve(__dirname, 'shims/navigation.tsx') },
      { find: '@', replacement: path.resolve(__dirname, '../src') },
    ],
  },
  define: {
    'process.env.NEXT_PUBLIC_SITE_URL': JSON.stringify('https://samiarehman.dev'),
    'process.env.NEXT_PUBLIC_FORM_ENDPOINT': 'undefined',
  },
  css: { postcss: path.resolve(__dirname, '..') },
  build: { outDir: path.resolve(__dirname, 'dist'), emptyOutDir: true, assetsInlineLimit: 100000000, cssCodeSplit: false, chunkSizeWarningLimit: 5000, rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } },
})
