// Makes JPEG copies of article photos for Pinterest.
// Pinterest's RSS auto-publish takes each Pin's image from the feed's <enclosure> tag, and its
// help pages do not list WebP as supported, so the feed points at these JPEGs instead.
// Source: public/images/{daily,lifestyle}/*.webp  ->  public/pins/{daily,lifestyle}/*.jpg
// The output folder is generated on every dev/build run and is not committed (see .gitignore).
import { readdir, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export default function pinImages() {
  return {
    name: 'pin-images',
    hooks: {
      'astro:config:setup': async ({ config, logger }) => {
        let sharp;
        try { sharp = (await import('sharp')).default; } catch { logger.warn('sharp not available; skipping Pinterest images'); return; }
        const pub = fileURLToPath(config.publicDir);
        let made = 0;
        for (const folder of ['daily', 'lifestyle']) {
          const src = path.join(pub, 'images', folder);
          const out = path.join(pub, 'pins', folder);
          await mkdir(out, { recursive: true });
          let files = [];
          try { files = (await readdir(src)).filter((f) => f.endsWith('.webp')); } catch { continue; }
          for (const f of files) {
            const from = path.join(src, f);
            const to = path.join(out, f.replace(/\.webp$/, '.jpg'));
            const [a, b] = await Promise.all([stat(from), stat(to).catch(() => null)]);
            if (b && b.mtimeMs >= a.mtimeMs) continue;
            await sharp(from).flatten({ background: '#ffffff' }).jpeg({ quality: 84, mozjpeg: true }).toFile(to);
            made++;
          }
        }
        if (made) logger.info(`made ${made} Pinterest JPEG(s)`);
      },
    },
  };
}
