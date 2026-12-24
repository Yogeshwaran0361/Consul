import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('_extracted_images');
const OUT_DIR = path.resolve('public/images/buses');

const MANIFEST = [
  {
    src: 'Screenshot_20261218-163854_Instagram.png',
    slug: 'sri-rama-jayam',
    topTrim: 4,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-163908_Instagram.png',
    slug: 'sri-rengha',
    topTrim: 2,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164552_Instagram.png',
    slug: 'nnl-blue',
    topTrim: 2,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-163640_Instagram.png',
    slug: 'kbl-kannappa',
    topTrim: 0,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-163707_Instagram.png',
    slug: 'nnl-sri-panndiya',
    topTrim: 0,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-163842_Instagram.png',
    slug: 'ats-thangaratham',
    topTrim: 0,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164118_Instagram.png',
    slug: 'siyaraa',
    topTrim: 8,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164208_Instagram.png',
    slug: 'visalatshi-rms',
    topTrim: 0,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164423_Instagram.png',
    slug: 'thillainayaki',
    topTrim: 0,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164445_Instagram.png',
    slug: 'bharathi',
    topTrim: 2,
    bottomTrim: 0,
  },
  {
    src: 'Screenshot_20261218-164533_Instagram.png',
    slug: 'sri-azhagarmalaiyan',
    topTrim: 0,
    bottomTrim: 0,
  },
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const results = [];

  for (const item of MANIFEST) {
    const inputPath = path.join(SRC_DIR, item.src);
    const meta = await sharp(inputPath).metadata();
    const width = meta.width;
    const height = meta.height - item.topTrim - item.bottomTrim;

    const base = sharp(inputPath).extract({
      left: 0,
      top: item.topTrim,
      width,
      height,
    });

    const fullPath = path.join(OUT_DIR, `${item.slug}.webp`);
    const thumbPath = path.join(OUT_DIR, `${item.slug}-thumb.webp`);

    const fullInfo = await base
      .clone()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(fullPath);

    const thumbInfo = await base
      .clone()
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(thumbPath);

    results.push({
      slug: item.slug,
      full: `${fullInfo.width}x${fullInfo.height} (${(fullInfo.size / 1024).toFixed(0)} KB)`,
      thumb: `${thumbInfo.width}x${thumbInfo.height} (${(thumbInfo.size / 1024).toFixed(0)} KB)`,
    });
  }

  console.table(results);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
