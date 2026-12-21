// ==========================================================
// vite.config.js - Plugin solo para desarrollo
// ==========================================================

import { defineConfig, loadEnv } from 'vite';

// Cuando el navegador pide /api/chat, ejecuta api/chat.js
// imitando lo que hace Vercel en producción.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
        // 1. Leer el cuerpo de la petición y convertirlo en objeto
        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }
        const raw = Buffer.concat(chunks).toString();

        try {
          req.body = raw ? JSON.parse(raw) : {};
        } catch {
          req.body = {};
        }

        // 2. Helpers que Vercel agrega y Node no trae
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        // 3. Cargar api/chat.js y ejecutar su función
        try {
          const api = await server.ssrLoadModule('/api/chat.js');
          await api.default(req, res);
        } catch (error) {
          console.error(error);
          res.status(500).json({ error: 'Error interno' });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return { plugins: [localApi()] };
});