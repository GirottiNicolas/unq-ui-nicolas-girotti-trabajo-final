import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '')

    if (!env.VITE_API_URL) {
        throw new Error(
            'ERROR: Falta configurar VITE_API_URL en el archivo .env'
        )
    }

    return {
        plugins: [
            react(),
            babel({ presets: [reactCompilerPreset()] })
        ],
    }
})