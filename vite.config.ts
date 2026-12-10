import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

function inlineLocalImagePaths(code: string, rootDir: string): string {
  // Replace quoted local asset paths like "/assets/..." or "/src/assets/images/..."
  // with self-contained base64 data URIs so the standalone HTML file renders offline
  // and inside embedded iframes (e.g., Google Sites) without external asset files.
  return code.replace(/(["'`])(\/(?:src\/assets|assets)\/[^"'`\\]+\.(?:png|jpe?g|webp|svg|gif))\1/gi, (match, quote, relPath) => {
    const cleanRel = relPath.replace(/^\/+/, '');
    const candidates = [
      path.resolve(rootDir, cleanRel),
      path.resolve(rootDir, 'public', cleanRel),
    ];
    const filePath = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
    if (!filePath) return match;

    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_BY_EXT[ext] || 'application/octet-stream';
    const base64 = fs.readFileSync(filePath).toString('base64');
    return `${quote}data:${mime};base64,${base64}${quote}`;
  });
}

function singleFileHtmlPlugin(rootDir: string): Plugin {
  return {
    name: 'single-file-html-bundle',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlKey = Object.keys(bundle).find((k) => k.endsWith('.html'));
      if (!htmlKey) return;

      const htmlAsset = bundle[htmlKey];
      if (htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;

      // Collect and inline all CSS assets emitted by Vite
      const cssKeys = Object.keys(bundle).filter((k) => k.endsWith('.css'));
      let combinedCss = '';
      for (const cssKey of cssKeys) {
        const cssItem = bundle[cssKey];
        if (cssItem.type === 'asset') {
          combinedCss += typeof cssItem.source === 'string'
            ? cssItem.source
            : Buffer.from(cssItem.source).toString('utf8');
          delete bundle[cssKey];
        }
      }

      // Collect and inline all JS entry/chunk modules emitted by Vite
      const jsKeys = Object.keys(bundle).filter((k) => k.endsWith('.js'));
      let combinedJs = '';
      for (const jsKey of jsKeys) {
        const jsItem = bundle[jsKey];
        if (jsItem.type === 'chunk') {
          combinedJs += jsItem.code;
          delete bundle[jsKey];
        }
      }

      // Inline local images directly into the bundled JS & CSS
      combinedCss = inlineLocalImagePaths(combinedCss, rootDir);
      combinedJs = inlineLocalImagePaths(combinedJs, rootDir);

      // Escape closing script tags inside JS strings so HTML parsing never breaks
      const safeJs = combinedJs.replace(/<\/script/gi, '<\\/script');

      // Remove external Vite stylesheet/modulepreload/module-script tags from HTML
      html = html.replace(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']\/assets\/[^"']+["'][^>]*>\s*/gi, '');
      html = html.replace(/<link[^>]+rel=["']modulepreload["'][^>]*>\s*/gi, '');
      html = html.replace(/<script[^>]+src=["']\/assets\/[^"']+["'][^>]*>\s*<\/script>\s*/gi, '');

      // Inject inline CSS into <head>
      if (combinedCss.trim()) {
        html = html.replace('</head>', `  <style>\n${combinedCss}\n    </style>\n  </head>`);
      }

      // Inject inline JS at the end of <body> so #root is already in the DOM
      if (safeJs.trim()) {
        html = html.replace('</body>', `  <script>\n${safeJs}\n    </script>\n  </body>`);
      }

      htmlAsset.source = html;
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distHtmlPath = path.resolve(rootDir, 'dist', 'index.html');
      if (fs.existsSync(distHtmlPath)) {
        // Remove unused dist/assets directory if empty or leftover
        const distAssetsDir = path.resolve(rootDir, 'dist', 'assets');
        if (fs.existsSync(distAssetsDir)) {
          fs.rmSync(distAssetsDir, {recursive: true, force: true});
        }
        // Write standalone copy to project root for easy access/download
        fs.copyFileSync(distHtmlPath, path.resolve(rootDir, 'philly-music-pros.html'));
      }
    },
  };
}

export default defineConfig(() => {
  const rootDir = import.meta.dirname;
  return {
    plugins: [
      react(),
      tailwindcss(),
      singleFileHtmlPlugin(rootDir),
    ],
    build: {
      cssCodeSplit: false,
      assetsInlineLimit: 100_000_000,
      rolldownOptions: {
        output: {
          format: 'iife' as const,
          inlineDynamicImports: true,
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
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
