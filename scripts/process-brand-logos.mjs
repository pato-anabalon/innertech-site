// Prepares the brand logos in public/brands-carousel for the brands section.
//
// For each logo it writes two trimmed WebP files to public/brands-carousel/processed:
//   <slug>-mono.webp   the logo as one white silhouette (white backgrounds removed), for dark grounds
//   <slug>-colour.webp the logo as supplied, cropped to the same box, shown on a white plate
// and records each logo's proportions in src/data/brand-logos.json, so the page can size every
// logo to the same visual weight.
//
// Run with: npm run brands:process

import fs from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

const SOURCE = 'public/brands-carousel';
const OUTPUT = path.join(SOURCE, 'processed');
const MANIFEST = 'src/data/brand-logos.json';

// Display names, by file name.
const names = {
  beninca: 'Beninca',
  bft: 'BFT',
  came: 'CAME',
  cardin: 'Cardin',
  centurion: 'Centurion Systems',
  dea: 'DEA',
  downee: 'Downee',
  faac: 'FAAC',
  genius: 'Genius',
  mhouse: 'Mhouse',
  roger: 'Roger Technology'
};

// How much of a pixel is ink rather than paper: white and near-white count as paper.
const ink = (r, g, b) => {
  const lightest = Math.min(r, g, b);
  return Math.max(0, Math.min(1, (228 - lightest) / 40));
};

const files = (await fs.readdir(SOURCE)).filter((file) => /\.(png|webp|avif|jpe?g)$/i.test(file));
await fs.mkdir(OUTPUT, { recursive: true });

const manifest = [];

for (const file of files.sort()) {
  const slug = path.parse(file).name;
  const { data, info } = await sharp(path.join(SOURCE, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  const mono = Buffer.alloc(data.length);
  let covered = 0;

  for (let i = 0; i < data.length; i += 4) {
    const alpha = (data[i + 3] / 255) * ink(data[i], data[i + 1], data[i + 2]);
    mono[i] = mono[i + 1] = mono[i + 2] = 255;
    mono[i + 3] = Math.round(alpha * 255);
    covered += alpha;
  }

  const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
  const monoImage = await sharp(mono, raw).trim({ threshold: 1 }).webp({ quality: 90 }).toBuffer({
    resolveWithObject: true
  });
  await fs.writeFile(path.join(OUTPUT, `${slug}-mono.webp`), monoImage.data);

  // Crop the colour version to the same box as the silhouette.
  const { trimOffsetLeft = 0, trimOffsetTop = 0 } = monoImage.info;
  await sharp(data, raw)
    .extract({
      left: -trimOffsetLeft,
      top: -trimOffsetTop,
      width: monoImage.info.width,
      height: monoImage.info.height
    })
    .webp({ quality: 90 })
    .toFile(path.join(OUTPUT, `${slug}-colour.webp`));

  manifest.push({
    slug,
    name: names[slug] ?? slug,
    width: monoImage.info.width,
    height: monoImage.info.height,
    // The share of the cropped box that is ink: a solid badge reads heavier than thin letters.
    density: Number((covered / (monoImage.info.width * monoImage.info.height)).toFixed(3))
  });
}

await fs.writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Processed ${manifest.length} logos into ${OUTPUT}`);
