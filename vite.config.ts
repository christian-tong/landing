import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const isUserPage = repositoryName.endsWith('.github.io')
const base = process.env.GITHUB_ACTIONS
  ? isUserPage
    ? '/'
    : `/${repositoryName}/`
  : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  server: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
    },
  },
  preview: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})
