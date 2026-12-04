import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createFinomalApp } from './src/server/app';

const PORT = Number(process.env.PORT || 3000);
const currentFile = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFile);
const isBundledProd = currentFile.endsWith('.mjs');
const isProduction =
  process.env.NODE_ENV === 'production' ||
  process.env.RENDER === 'true' ||
  isBundledProd;

async function startServer() {
  const { app } = createFinomalApp();

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const cwdDist = path.resolve(process.cwd(), 'dist');
    const distDir =
      isBundledProd && fs.existsSync(path.join(currentDir, 'index.html'))
        ? currentDir
        : cwdDist;

    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FINOMAL Shield server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FINOMAL Shield server:', err);
  process.exit(1);
});
