import * as THREE from 'three';

// Deterministic pseudo-random helper so pixel textures look identical every visit
function hash2(x: number, y: number, seed = 13): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeCanvas(size = 32): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}

function finalizeTex(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1, srgb = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestMipmapLinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export interface VoxelTextureSet {
  mossyStone: THREE.CanvasTexture;
  ashlarStone: THREE.CanvasTexture;
  darkStone: THREE.CanvasTexture;
  cobble: THREE.CanvasTexture;
  plaster: THREE.CanvasTexture;
  timber: THREE.CanvasTexture;
  plank: THREE.CanvasTexture;
  plankDark: THREE.CanvasTexture;
  tealRoof: THREE.CanvasTexture;
  brick: THREE.CanvasTexture;
  foliage: THREE.CanvasTexture;
  foliageDark: THREE.CanvasTexture;
  foliageBright: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  riverBed: THREE.CanvasTexture;
  guildBanner: THREE.CanvasTexture;
  windowGlow: THREE.CanvasTexture;
  doorWood: THREE.CanvasTexture;
  kabaddiCourt: THREE.CanvasTexture;
  dispose: () => void;
}

let cachedSet: VoxelTextureSet | null = null;

function drawStoneBlocks(mossAmount: number, baseTone: [number, number, number], seed: number): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  // Deep mortar base
  ctx.fillStyle = `rgb(${Math.max(12, baseTone[0] - 48)}, ${Math.max(12, baseTone[1] - 46)}, ${Math.max(14, baseTone[2] - 42)})`;
  ctx.fillRect(0, 0, 32, 32);

  const rows = [
    { y: 1, h: 7, splits: [0, 12, 23, 32] },
    { y: 9, h: 7, splits: [0, 7, 20, 32] },
    { y: 17, h: 6, splits: [0, 15, 26, 32] },
    { y: 24, h: 7, splits: [0, 10, 22, 32] },
  ];

  rows.forEach((row, rIdx) => {
    for (let i = 0; i < row.splits.length - 1; i++) {
      const x0 = row.splits[i] + 1;
      const w = row.splits[i + 1] - row.splits[i] - 2;
      const v = (hash2(i, rIdx, seed) - 0.5) * 24;
      const r = Math.min(255, Math.max(0, Math.round(baseTone[0] + v)));
      const g = Math.min(255, Math.max(0, Math.round(baseTone[1] + v * 0.96)));
      const b = Math.min(255, Math.max(0, Math.round(baseTone[2] + v * 0.92)));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x0, row.y, w, row.h);

      // Top highlight edge
      ctx.fillStyle = `rgb(${Math.min(255, r + 20)},${Math.min(255, g + 20)},${Math.min(255, b + 18)})`;
      ctx.fillRect(x0, row.y, w, 1);
      // Bottom shade edge
      ctx.fillStyle = `rgb(${Math.max(0, r - 22)},${Math.max(0, g - 22)},${Math.max(0, b - 20)})`;
      ctx.fillRect(x0, row.y + row.h - 1, w, 1);

      // Pixel surface noise
      for (let py = row.y + 1; py < row.y + row.h - 1; py++) {
        for (let px = x0; px < x0 + w; px++) {
          const n = hash2(px, py, seed + 5);
          if (n > 0.78) {
            ctx.fillStyle = `rgba(255,250,240,0.12)`;
            ctx.fillRect(px, py, 1, 1);
          } else if (n < 0.16) {
            ctx.fillStyle = `rgba(10,12,18,0.16)`;
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }
    }
  });

  // Moss flecks creeping along mortar & top
  if (mossAmount > 0) {
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        const edgeBias = y < 5 ? 0.35 : 0;
        const m = hash2(x, y, seed + 31);
        if (m < mossAmount * (0.22 + edgeBias)) {
          const shade = hash2(x, y, seed + 77);
          ctx.fillStyle = shade > 0.55 ? '#558238' : shade > 0.25 ? '#3d6329' : '#6c9c43';
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }

  return c;
}

function drawWoodPlanks(base: [number, number, number], seed: number): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, 32, 32);

  for (let p = 0; p < 4; p++) {
    const y0 = p * 8;
    const tone = (hash2(p, 1, seed) - 0.5) * 20;
    const r = Math.min(255, Math.max(0, Math.round(base[0] + tone)));
    const g = Math.min(255, Math.max(0, Math.round(base[1] + tone * 0.85)));
    const b = Math.min(255, Math.max(0, Math.round(base[2] + tone * 0.65)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y0, 32, 7);

    // Subtle grain streaks
    for (let y = y0 + 1; y < y0 + 6; y++) {
      for (let x = 0; x < 32; x++) {
        const n = hash2(x * 0.4, y, seed + p);
        if (n > 0.72) {
          ctx.fillStyle = `rgba(255,220,165,0.12)`;
          ctx.fillRect(x, y, 2, 1);
        } else if (n < 0.18) {
          ctx.fillStyle = `rgba(38,20,8,0.18)`;
          ctx.fillRect(x, y, 2, 1);
        }
      }
    }
    // Seam line
    ctx.fillStyle = `rgb(${Math.max(10, r - 48)},${Math.max(8, g - 38)},${Math.max(6, b - 28)})`;
    ctx.fillRect(0, y0 + 7, 32, 1);

    // Nail heads & vertical joint
    const joint = ((p * 11 + 6) % 24) + 4;
    ctx.fillRect(joint, y0, 1, 7);
    ctx.fillStyle = '#241a12';
    ctx.fillRect(joint - 2, y0 + 2, 1, 1);
    ctx.fillRect(joint + 2, y0 + 4, 1, 1);
  }
  return c;
}

function drawTealRoof(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = '#0d363e';
  ctx.fillRect(0, 0, 32, 32);

  for (let row = 0; row < 4; row++) {
    const y0 = row * 8;
    const offset = (row % 2) * 4;
    for (let col = -1; col < 5; col++) {
      const x0 = col * 8 + offset;
      const n = hash2(col, row, 91);
      const palettes = ['#196b73', '#1d7d82', '#145a64', '#238c8d', '#16656c'];
      ctx.fillStyle = palettes[Math.floor(n * palettes.length)];
      ctx.fillRect(x0 + 1, y0, 6, 7);
      // Highlight bevel
      ctx.fillStyle = '#33a3a1';
      ctx.fillRect(x0 + 1, y0, 6, 1);
      // Shadow lip
      ctx.fillStyle = '#0e4249';
      ctx.fillRect(x0 + 1, y0 + 6, 6, 1);
      // Copper/gold patina fleck
      if (n > 0.78) {
        ctx.fillStyle = '#58c0b4';
        ctx.fillRect(x0 + 3, y0 + 2, 2, 2);
      }
    }
  }
  return c;
}

function drawPlaster(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = '#e7dac2';
  ctx.fillRect(0, 0, 32, 32);
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const n = hash2(x, y, 55);
      if (n > 0.78) {
        ctx.fillStyle = '#f2e8d4';
        ctx.fillRect(x, y, 1, 1);
      } else if (n < 0.2) {
        ctx.fillStyle = '#d3c2a6';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  // Subtle lower weathering
  ctx.fillStyle = 'rgba(130, 108, 78, 0.12)';
  ctx.fillRect(0, 26, 32, 6);
  return c;
}

function drawBrick(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = '#b9a894';
  ctx.fillRect(0, 0, 32, 32);
  for (let r = 0; r < 4; r++) {
    const y0 = r * 8 + 1;
    const off = (r % 2) * 8;
    for (let i = -1; i < 3; i++) {
      const x0 = i * 16 + off + 1;
      const n = hash2(i, r, 41);
      const colors = ['#9a4b38', '#863e2f', '#a75a42', '#7a3b2e'];
      ctx.fillStyle = colors[Math.floor(n * colors.length)];
      ctx.fillRect(x0, y0, 14, 6);
      ctx.fillStyle = 'rgba(255,210,175,0.14)';
      ctx.fillRect(x0, y0, 14, 1);
    }
  }
  return c;
}

function drawFoliage(palette: string[], seed: number): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, 32, 32);
  for (let y = 0; y < 32; y += 2) {
    for (let x = 0; x < 32; x += 2) {
      const n = hash2(x, y, seed);
      ctx.fillStyle = palette[Math.floor(n * palette.length)];
      ctx.fillRect(x, y, 2, 2);
      if (n > 0.85) {
        ctx.fillStyle = palette[palette.length - 1];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return c;
}

function drawRiverBed(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = '#1d5662';
  ctx.fillRect(0, 0, 32, 32);
  const pebbles = ['#2a6c75', '#17424c', '#3c8085', '#4c726d', '#244b52', '#64857a'];
  for (let i = 0; i < 48; i++) {
    const px = Math.floor(hash2(i, 2, 19) * 30);
    const py = Math.floor(hash2(i, 7, 19) * 30);
    const pw = 2 + Math.floor(hash2(i, 3, 29) * 3);
    const ph = 2 + Math.floor(hash2(i, 5, 29) * 3);
    ctx.fillStyle = pebbles[Math.floor(hash2(i, 9, 11) * pebbles.length)];
    ctx.fillRect(px, py, pw, ph);
  }
  return c;
}

function drawGuildBanner(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(64);
  // Teal pennant background
  ctx.fillStyle = '#115862';
  ctx.fillRect(0, 0, 64, 64);
  // Gold ornate border
  ctx.fillStyle = '#f2be4a';
  ctx.fillRect(2, 2, 60, 4);
  ctx.fillRect(2, 2, 4, 54);
  ctx.fillRect(58, 2, 4, 54);
  ctx.fillRect(2, 54, 60, 4);
  // Inner teal field
  ctx.fillStyle = '#166f79';
  ctx.fillRect(8, 8, 48, 44);
  // Golden gear emblem
  ctx.fillStyle = '#f7cf6c';
  ctx.fillRect(22, 18, 20, 20);
  ctx.fillRect(29, 13, 6, 30);
  ctx.fillRect(17, 25, 30, 6);
  ctx.fillStyle = '#166f79';
  ctx.fillRect(27, 23, 10, 10);
  // Compass legs crossing emblem
  ctx.strokeStyle = '#ffd978';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(32, 12);
  ctx.lineTo(20, 47);
  ctx.moveTo(32, 12);
  ctx.lineTo(44, 47);
  ctx.stroke();
  return c;
}

function drawWindowGlow(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  // Warm golden interior gradient
  const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 22);
  grad.addColorStop(0, '#fff3b8');
  grad.addColorStop(0.55, '#f5b33d');
  grad.addColorStop(1, '#b8621b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  // Dark wood mullions
  ctx.fillStyle = '#382213';
  ctx.fillRect(0, 0, 32, 3);
  ctx.fillRect(0, 29, 32, 3);
  ctx.fillRect(0, 0, 3, 32);
  ctx.fillRect(29, 0, 3, 32);
  ctx.fillRect(14, 0, 3, 32);
  ctx.fillRect(0, 14, 32, 3);
  return c;
}

function drawDoorWood(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(32);
  ctx.fillStyle = '#4e2e19';
  ctx.fillRect(0, 0, 32, 32);
  for (let x = 0; x < 32; x += 8) {
    ctx.fillStyle = x % 16 === 0 ? '#5b371e' : '#4a2c17';
    ctx.fillRect(x, 0, 7, 32);
    ctx.fillStyle = '#2d1a0e';
    ctx.fillRect(x + 7, 0, 1, 32);
  }
  // Iron strap hinges & rivets
  ctx.fillStyle = '#22262b';
  ctx.fillRect(0, 7, 32, 3);
  ctx.fillRect(0, 22, 32, 3);
  ctx.fillStyle = '#d4a348';
  ctx.fillRect(25, 15, 3, 3);
  return c;
}

function drawKabaddiCourt(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 160;
  const ctx = c.getContext('2d')!;
  // Packed terracotta-clay earth court
  ctx.fillStyle = '#b98856';
  ctx.fillRect(0, 0, 256, 160);
  // Subtle dirt speckles
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(92,56,28,0.18)' : 'rgba(245,222,188,0.16)';
    ctx.fillRect((hash2(i, 1, 5) * 256) | 0, (hash2(i, 2, 9) * 160) | 0, 3, 3);
  }
  // Crisp chalk boundary lines (classic kabaddi court layout)
  ctx.strokeStyle = '#f8f3e6';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 232, 136);
  // Lobbies
  ctx.beginPath();
  ctx.moveTo(12, 28);
  ctx.lineTo(244, 28);
  ctx.moveTo(12, 132);
  ctx.lineTo(244, 132);
  // Mid line
  ctx.moveTo(128, 12);
  ctx.lineTo(128, 148);
  // Baulk lines
  ctx.moveTo(74, 28);
  ctx.lineTo(74, 132);
  ctx.moveTo(182, 28);
  ctx.lineTo(182, 132);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('KABADDI COURT', 128, 154);
  return c;
}

export function getVoxelTextures(): VoxelTextureSet {
  if (cachedSet) return cachedSet;

  const mossyStone = finalizeTex(drawStoneBlocks(0.75, [118, 122, 120], 11));
  const ashlarStone = finalizeTex(drawStoneBlocks(0.18, [168, 158, 142], 23));
  const darkStone = finalizeTex(drawStoneBlocks(0.45, [86, 92, 96], 37));
  const cobble = finalizeTex(drawStoneBlocks(0.32, [132, 128, 120], 51), 2, 2);
  const plaster = finalizeTex(drawPlaster());
  const timber = finalizeTex(drawWoodPlanks([78, 49, 29], 61));
  const plank = finalizeTex(drawWoodPlanks([146, 95, 50], 73));
  const plankDark = finalizeTex(drawWoodPlanks([106, 66, 36], 89));
  const tealRoof = finalizeTex(drawTealRoof(), 2, 2);
  const brick = finalizeTex(drawBrick());
  const foliage = finalizeTex(drawFoliage(['#2a5425', '#366c2b', '#448231', '#5a9b39', '#77b744'], 101));
  const foliageDark = finalizeTex(drawFoliage(['#1d3d22', '#265028', '#316230', '#3d7637'], 113));
  const foliageBright = finalizeTex(drawFoliage(['#3c7129', '#4f8c30', '#6ca83b', '#8dc448', '#b4d85c'], 127));
  const grass = finalizeTex(drawFoliage(['#3a6e2d', '#447e32', '#528d38', '#609c3f'], 139), 6, 6);
  const riverBed = finalizeTex(drawRiverBed(), 6, 6);
  const guildBanner = finalizeTex(drawGuildBanner(), 1, 1);
  const windowGlow = finalizeTex(drawWindowGlow(), 1, 1);
  const doorWood = finalizeTex(drawDoorWood(), 1, 1);
  const kabaddiCourt = finalizeTex(drawKabaddiCourt(), 1, 1);
  kabaddiCourt.wrapS = THREE.ClampToEdgeWrapping;
  kabaddiCourt.wrapT = THREE.ClampToEdgeWrapping;
  kabaddiCourt.magFilter = THREE.LinearFilter;

  const all = [
    mossyStone,
    ashlarStone,
    darkStone,
    cobble,
    plaster,
    timber,
    plank,
    plankDark,
    tealRoof,
    brick,
    foliage,
    foliageDark,
    foliageBright,
    grass,
    riverBed,
    guildBanner,
    windowGlow,
    doorWood,
    kabaddiCourt,
  ];

  cachedSet = {
    mossyStone,
    ashlarStone,
    darkStone,
    cobble,
    plaster,
    timber,
    plank,
    plankDark,
    tealRoof,
    brick,
    foliage,
    foliageDark,
    foliageBright,
    grass,
    riverBed,
    guildBanner,
    windowGlow,
    doorWood,
    kabaddiCourt,
    dispose: () => {
      all.forEach((t) => t.dispose());
      cachedSet = null;
    },
  };

  return cachedSet;
}

// Crisp pixel-lettered wood sign generator (only signs use pixel lettering!)
export function createSignTexture(title: string, subtitle?: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#3b2414';
  ctx.fillRect(0, 0, 512, 160);
  // Inner carved panel
  ctx.fillStyle = '#57361f';
  ctx.fillRect(10, 10, 492, 140);
  // Gold nail trim
  ctx.strokeStyle = '#e8b54c';
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, 480, 128);

  ctx.fillStyle = '#ffeab0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 40px "Silkscreen", monospace';
  ctx.fillText(title, 256, subtitle ? 64 : 80);

  if (subtitle) {
    ctx.fillStyle = '#a7e9e0';
    ctx.font = 'bold 20px "Silkscreen", monospace';
    ctx.fillText(subtitle, 256, 112);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
