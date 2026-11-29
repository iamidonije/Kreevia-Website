import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { generateRobotsTxt, generateSitemapXml } from './src/seo/sitemap';

function kreeviaSeoSitemapPlugin(): Plugin {
  return {
    name: 'kreevia-dynamic-sitemap',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname !== '/sitemap.xml' && pathname !== '/robots.txt') {
          return next();
        }

        const forwardedProto = req.headers['x-forwarded-proto'];
        const proto = Array.isArray(forwardedProto)
          ? forwardedProto[0]
          : forwardedProto || 'https';
        const host = req.headers['x-forwarded-host'] || req.headers.host;
        const hostStr = Array.isArray(host) ? host[0] : host;
        const dynamicOrigin =
          process.env.APP_URL || (hostStr ? `${proto}://${hostStr}` : 'https://kreevia.com');

        if (pathname === '/sitemap.xml') {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.setHeader('Cache-Control', 'public, max-age=3600');
          res.end(generateSitemapXml(dynamicOrigin));
          return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.end(generateRobotsTxt(dynamicOrigin));
      });
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;
      const buildOrigin = process.env.APP_URL || 'https://kreevia.com';
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), generateSitemapXml(buildOrigin), 'utf-8');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), generateRobotsTxt(buildOrigin), 'utf-8');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      kreeviaSeoSitemapPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
