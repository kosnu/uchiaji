import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    process.env.UCHIAJI_REACT_COMPILER !== '0' &&
      babel({ presets: [reactCompilerPreset()] }),
  ],
})
