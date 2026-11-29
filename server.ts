import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import contactHandler from './api/contact';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Middleware for parsing JSON request bodies with a safe size cap
  app.use(express.json({ limit: '64kb' }));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'kosiso-portfolio-api' });
  });

  // Contact Form API route
  app.all('/api/contact', async (req, res) => {
    try {
      await contactHandler(req, res);
    } catch (error: any) {
      console.error('[server] Contact endpoint execution error:', error);
      if (!res.headersSent) {
        res.status(500).json({
          success: false,
          error: 'An unexpected internal error occurred.'
        });
      }
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    // Serve static production build with clean URLs and genuine HTTP 404s
    const distPath = path.resolve(__dirname, 'dist');
    const notFoundPath = path.resolve(distPath, '404.html');

    // Permanent redirects matching vercel.json
    app.get('/skills-tools', (_req, res) => res.redirect(301, '/approach-skills'));
    app.get('/skills-tools/', (_req, res) => res.redirect(301, '/approach-skills'));
    app.get('/about', (_req, res) => res.redirect(301, '/#about'));
    app.get('/about/', (_req, res) => res.redirect(301, '/#about'));

    // Enforce consistent non-trailing-slash URLs (except root '/')
    app.use((req, res, next) => {
      if (req.method === 'GET' && req.path.length > 1 && req.path.endsWith('/')) {
        const cleanPath = req.path.replace(/\/+$/, '');
        const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        return res.redirect(301, `${cleanPath}${query}`);
      }
      next();
    });

    app.use(
      express.static(distPath, {
        index: 'index.html',
        redirect: false
      })
    );

    app.get('*', (req, res) => {
      const relativePath = req.path.replace(/^\/+/, '');
      const candidateHtml = path.resolve(distPath, relativePath, 'index.html');

      // Prevent directory traversal outside dist/
      if (
        relativePath &&
        candidateHtml.startsWith(distPath + path.sep) &&
        fs.existsSync(candidateHtml)
      ) {
        return res.status(200).sendFile(candidateHtml);
      }

      if (fs.existsSync(notFoundPath)) {
        return res.status(404).sendFile(notFoundPath);
      }

      return res.status(404).type('text/plain').send('404 Not Found');
    });
  } else {
    // Mount Vite middleware in development
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[server] Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[server] Failed to start server:', err);
  process.exit(1);
});
