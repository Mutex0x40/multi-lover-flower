import { defineConfig } from 'vite'
import { reactRouter } from '@react-router/dev/vite'
import tailwind from '@tailwindcss/vite'
import { origin } from './src/app/site.server.ts'
export default defineConfig(({ isPreview }) => ({
	plugins: isPreview ? [] : [reactRouter(), tailwind()],
	define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(origin) },
	...(isPreview && { build: { outDir: 'dist/client' } })
}))
