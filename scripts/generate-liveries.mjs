import fs from 'node:fs/promises';
import sharp from 'sharp';

const BASE_ATLAS =
  'C:/Users/yoges/.gemini/antigravity/brain/87ec5a13-491a-4936-8650-ba8298c6ec92/scratch/bus_diffuse.jpg';
const SPIDER_SRC =
  'C:/Users/yoges/.gemini/antigravity/brain/87ec5a13-491a-4936-8650-ba8298c6ec92/.user_uploaded/media_1798170713369_615b1231.jpg';
const OUT_DIR = 'public/models/textures';

function makeBlueOverlay() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 2048 2048">
    <defs>
      <linearGradient id="rb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#115CE0"/>
        <stop offset="58%" stop-color="#08328E"/>
        <stop offset="100%" stop-color="#051D58"/>
      </linearGradient>
      <linearGradient id="slv" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#EDF3FA"/>
        <stop offset="50%" stop-color="#B8C4D4"/>
        <stop offset="100%" stop-color="#F6F9FD"/>
      </linearGradient>
    </defs>
    <rect width="2048" height="2048" fill="url(#rb)"/>
    <rect x="520" y="340" width="1140" height="230" rx="60" fill="#EEF3FA" opacity="0.22"/>
    <!-- RIGHT SIDE body panel (y: 1210..1490, x: 200..1820) -->
    <g>
      <rect x="200" y="1215" width="1620" height="16" fill="#F59E0B"/>
      <polygon points="200,1300 920,1260 1560,1490 1200,1490 680,1340 200,1370" fill="url(#slv)"/>
      <polygon points="460,1235 1280,1320 1760,1490 1580,1490 1120,1350 460,1275" fill="#FFFFFF"/>
      <polygon points="220,1360 760,1390 1140,1490 880,1490 520,1430 220,1440" fill="#061126"/>
      <polygon points="1150,1250 1820,1410 1820,1460 1080,1285" fill="#E2E8F0"/>
    </g>
    <!-- LEFT SIDE body panel (upside-down y: 1515..1790, x: 0..1620) -->
    <g transform="translate(1620, 3305) rotate(180)">
      <rect x="0" y="1525" width="1620" height="16" fill="#F59E0B"/>
      <polygon points="0,1610 720,1570 1360,1790 1000,1790 480,1650 0,1680" fill="url(#slv)"/>
      <polygon points="260,1545 1080,1630 1560,1790 1380,1790 920,1660 260,1585" fill="#FFFFFF"/>
      <polygon points="20,1670 560,1700 940,1790 680,1790 320,1740 20,1750" fill="#061126"/>
      <polygon points="950,1560 1620,1720 1620,1760 880,1595" fill="#E2E8F0"/>
    </g>
    <!-- FRONT fascia silver V-swoosh (x: 1620..2048, y: 1480..2048) -->
    <polygon points="1630,1520 1840,1640 2048,1520 2048,1585 1840,1700 1630,1585" fill="url(#slv)"/>
    <rect x="1630" y="1680" width="418" height="14" fill="#F59E0B"/>
    <!-- REAR stripe -->
    <rect x="420" y="210" width="600" height="16" fill="#F59E0B"/>
    <polygon points="420,250 1020,250 1020,310 420,330" fill="url(#slv)"/>
  </svg>`);
}

function makeMaroonOverlay() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 2048 2048">
    <defs>
      <linearGradient id="mr" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#A61936"/>
        <stop offset="55%" stop-color="#6E0B1E"/>
        <stop offset="100%" stop-color="#3F0410"/>
      </linearGradient>
      <linearGradient id="crm" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FAF0D4"/>
        <stop offset="50%" stop-color="#EBD39D"/>
        <stop offset="100%" stop-color="#FFF6E0"/>
      </linearGradient>
      <linearGradient id="gld" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#F5B93A"/>
        <stop offset="50%" stop-color="#D99422"/>
        <stop offset="100%" stop-color="#FFE29A"/>
      </linearGradient>
    </defs>
    <rect width="2048" height="2048" fill="url(#mr)"/>
    <rect x="500" y="320" width="1200" height="260" rx="60" fill="url(#crm)" opacity="0.28"/>
    <!-- RIGHT SIDE body panel -->
    <g>
      <rect x="200" y="1215" width="1620" height="120" fill="url(#crm)"/>
      <rect x="200" y="1215" width="1620" height="16" fill="url(#gld)"/>
      <polygon points="200,1270 980,1235 1620,1490 1280,1490 700,1325 200,1350" fill="url(#mr)"/>
      <polygon points="420,1225 1240,1315 1790,1490 1630,1490 1100,1345 420,1265" fill="url(#gld)"/>
      <polygon points="220,1390 880,1355 1280,1490 1000,1490 620,1425 220,1455" fill="url(#crm)"/>
      <polygon points="1180,1245 1820,1410 1820,1465 1100,1278" fill="url(#gld)"/>
    </g>
    <!-- LEFT SIDE body panel (upside-down) -->
    <g transform="translate(1620, 3305) rotate(180)">
      <rect x="0" y="1525" width="1620" height="120" fill="url(#crm)"/>
      <rect x="0" y="1525" width="1620" height="16" fill="url(#gld)"/>
      <polygon points="0,1580 780,1545 1420,1790 1080,1790 500,1635 0,1660" fill="url(#mr)"/>
      <polygon points="220,1535 1040,1625 1590,1790 1430,1790 900,1655 220,1575" fill="url(#gld)"/>
      <polygon points="20,1700 680,1665 1080,1790 800,1790 420,1735 20,1765" fill="url(#crm)"/>
      <polygon points="980,1555 1620,1720 1620,1775 900,1588" fill="url(#gld)"/>
    </g>
    <!-- FRONT fascia gold V-swoosh -->
    <polygon points="1630,1520 1840,1640 2048,1520 2048,1590 1840,1710 1630,1590" fill="url(#crm)"/>
    <polygon points="1630,1555 1840,1675 2048,1555 2048,1585 1840,1705 1630,1585" fill="url(#gld)"/>
    <!-- REAR accent -->
    <rect x="420" y="200" width="600" height="18" fill="url(#gld)"/>
    <polygon points="420,235 1020,235 1020,310 420,325" fill="url(#crm)"/>
  </svg>`);
}

async function buildGraphicOverlay() {
  const sMeta = await sharp(SPIDER_SRC).metadata();
  // Extract the actual vibrant Spider-Man swirl artwork so the hero sits clearly in frame
  const strip = await sharp(SPIDER_SRC)
    .extract({
      left: Math.round(sMeta.width * 0.02),
      top: Math.round(sMeta.height * 0.44),
      width: Math.round(sMeta.width * 0.48),
      height: Math.round(sMeta.height * 0.22),
    })
    .resize(1640, 295, { fit: 'cover', position: 'top' })
    .toBuffer();

  const stripFlipped = await sharp(strip).flip().flop().toBuffer();

  const bgGrad = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048">
    <defs>
      <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0EA5E9"/>
        <stop offset="35%" stop-color="#E11D48"/>
        <stop offset="70%" stop-color="#F59E0B"/>
        <stop offset="100%" stop-color="#4F46E5"/>
      </linearGradient>
    </defs>
    <rect width="2048" height="2048" fill="url(#gg)"/>
  </svg>`);

  return sharp(bgGrad)
    .composite([
      { input: strip, left: 190, top: 1200 },
      { input: stripFlipped, left: 0, top: 1500 },
    ])
    .png()
    .toBuffer();
}

async function bakeLivery(overlayBuf, outFile) {
  const { data: base, info } = await sharp(BASE_ATLAS).raw().toBuffer({ resolveWithObject: true });
  const { data: over } = await sharp(overlayBuf).resize(info.width, info.height).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  const out = Buffer.from(base);

  for (let p = 0; p < info.width * info.height; p++) {
    const x = p % info.width;
    const y = (p - x) / info.width;

    // Keep bright silver alloy wheel rims untouched for photorealism!
    const inWheelZone =
      (y < 360 && (x < 390 || x > 1030)) ||
      (x < 360 && y >= 360 && y < 1180);
    if (inWheelZone) continue;

    const i = p * ch;
    const o = p * 4;
    const r = base[i];
    const g = base[i + 1];
    const b = base[i + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const luma = (r + g + b) / 3;
    const sat = maxC - minC;

    // Paint ONLY white/light-grey body panels; keep dark glass, tires, wipers & grilles intact!
    if (luma > 132 && sat < 36) {
      const w = Math.min(1, Math.max(0, (luma - 132) / 58));
      const shade = Math.min(1.06, luma / 228);
      const nr = Math.min(255, Math.round(over[o] * shade));
      const ng = Math.min(255, Math.round(over[o + 1] * shade));
      const nb = Math.min(255, Math.round(over[o + 2] * shade));
      out[i] = Math.round(r * (1 - w) + nr * w);
      out[i + 1] = Math.round(g * (1 - w) + ng * w);
      out[i + 2] = Math.round(b * (1 - w) + nb * w);
    }
  }

  const res = await sharp(out, { raw: { width: info.width, height: info.height, channels: ch } })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outFile);
  console.log(outFile, Math.round(res.size / 1024), 'KB');
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await bakeLivery(await sharp(makeBlueOverlay()).png().toBuffer(), `${OUT_DIR}/livery-blue.jpg`);
  await bakeLivery(await buildGraphicOverlay(), `${OUT_DIR}/livery-graphic.jpg`);
  await bakeLivery(await sharp(makeMaroonOverlay()).png().toBuffer(), `${OUT_DIR}/livery-maroon.jpg`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
