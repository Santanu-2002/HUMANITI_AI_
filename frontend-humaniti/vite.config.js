import { defineConfig } from 'vite';

const localBackend = 'http://127.0.0.1:8000';
const renderBackend = 'https://humaniti-ai.onrender.com';

export default defineConfig(({ mode }) => ({
    server: {
        proxy: {
            '/api': {
                target: mode === 'render' ? renderBackend : localBackend,
                changeOrigin: true,
            },
        },
    },
}));
