import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const GALLERY_IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.avif',
  '.gif',
]);

function formatTitleFromFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '');
  const withoutOrderPrefix = withoutExt.replace(/^\d+[\s._-]*/, '');
  const cleaned = (withoutOrderPrefix || withoutExt)
    .replace(/[-_]+/g, ' ')
    .trim();

  if (!cleaned) return 'Graphic & Marketing Design';

  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
}

function galleryAssetsPlugin(): Plugin {
  const virtualModuleId = 'virtual:gallery-images';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;
  const galleryDir = path.resolve(import.meta.dirname, 'public/assets/gallery');

  return {
    name: 'gallery-assets-manifest',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
      return null;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null;

      let entries: Array<{filename: string; src: string; title: string}> = [];

      try {
        if (fs.existsSync(galleryDir)) {
          const files = fs
            .readdirSync(galleryDir, {withFileTypes: true})
            .filter((entry) => {
              if (!entry.isFile()) return false;
              const ext = path.extname(entry.name).toLowerCase();
              return GALLERY_IMAGE_EXTENSIONS.has(ext);
            })
            .map((entry) => entry.name)
            .sort((a, b) =>
              a.localeCompare(b, undefined, {numeric: true, sensitivity: 'base'})
            );

          entries = files.map((filename) => ({
            filename,
            src: `/assets/gallery/${encodeURIComponent(filename)}`,
            title: formatTitleFromFilename(filename),
          }));
        }
      } catch {
        entries = [];
      }

      return `export default ${JSON.stringify(entries)};`;
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), galleryAssetsPlugin()],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'motion/react'],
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
