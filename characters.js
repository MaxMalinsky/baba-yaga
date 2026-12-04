// Simple SVG characters and scenes made from basic shapes.

const PORTRAITS = {
  girl: `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M22 100 Q50 58 78 100 Z" fill="#7a3b2e"/>
      <circle cx="50" cy="48" r="20" fill="#f3d2b3"/>
      <path d="M27 50 Q28 22 50 22 Q72 22 73 50 Q66 34 50 34 Q34 34 27 50 Z" fill="#c0392b"/>
      <path d="M30 52 L22 74 L38 60 Z" fill="#c0392b"/>
      <circle cx="43" cy="50" r="2.2" fill="#2b1b12"/>
      <circle cx="57" cy="50" r="2.2" fill="#2b1b12"/>
      <path d="M45 58 Q50 61 55 58" stroke="#8a4b3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="39" cy="56" r="3" fill="#e9a08f" opacity=".6"/>
      <circle cx="61" cy="56" r="3" fill="#e9a08f" opacity=".6"/>
      <path d="M32 92 h36" stroke="#d9b36a" stroke-width="3" stroke-dasharray="3 3"/>
    </svg>`,
  prince: `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M20 100 Q50 60 80 100 Z" fill="#2f4f7a"/>
      <path d="M44 72 h12 v28 h-12 z" fill="#d4a017" opacity=".8"/>
      <circle cx="50" cy="50" r="19" fill="#f1cfae"/>
      <path d="M31 46 Q33 30 50 30 Q67 30 69 46 Q60 38 50 38 Q40 38 31 46 Z" fill="#6b4423"/>
      <path d="M32 32 L36 16 L43 26 L50 12 L57 26 L64 16 L68 32 Z" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/>
      <circle cx="50" cy="22" r="2.5" fill="#c0392b"/>
      <circle cx="43" cy="51" r="2.2" fill="#1d140d"/>
      <circle cx="57" cy="51" r="2.2" fill="#1d140d"/>
      <path d="M45 59 h10" stroke="#7a4b35" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  cat: `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M26 100 Q30 66 50 66 Q70 66 74 100 Z" fill="#6f7377"/>
      <path d="M30 40 L28 14 L46 30 Z" fill="#7d8186"/>
      <path d="M70 40 L72 14 L54 30 Z" fill="#7d8186"/>
      <path d="M32 34 L31 21 L41 30 Z" fill="#d79a9a"/>
      <path d="M68 34 L69 21 L59 30 Z" fill="#d79a9a"/>
      <ellipse cx="50" cy="48" rx="23" ry="20" fill="#7d8186"/>
      <ellipse cx="41" cy="46" rx="5" ry="6" fill="#9bd36a"/>
      <ellipse cx="59" cy="46" rx="5" ry="6" fill="#9bd36a"/>
      <ellipse cx="41" cy="46" rx="1.4" ry="5" fill="#111"/>
      <ellipse cx="59" cy="46" rx="1.4" ry="5" fill="#111"/>
      <path d="M47 55 L53 55 L50 58 Z" fill="#d79a9a"/>
      <path d="M50 58 Q46 63 43 60 M50 58 Q54 63 57 60" stroke="#333" stroke-width="1.4" fill="none"/>
      <path d="M36 56 L20 53 M36 59 L21 61 M64 56 L80 53 M64 59 L79 61" stroke="#e8e8e8" stroke-width="1"/>
      <path d="M38 78 v14 M50 76 v16 M62 78 v14" stroke="#5a5e62" stroke-width="2" opacity=".7"/>
    </svg>`,
};

// Scene illustrations, 200x120
const SCENES = {
  yaga: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="0" y="96" width="200" height="24" fill="#5a3d2b" opacity=".35"/>
      <path d="M70 120 Q100 50 130 120 Z" fill="#4b3a5a"/>
      <path d="M78 120 Q100 70 122 120" fill="#c0392b" opacity=".7"/>
      <path d="M72 46 Q100 18 128 46 L132 66 Q100 54 68 66 Z" fill="#6d5a3a"/>
      <ellipse cx="100" cy="58" rx="20" ry="22" fill="#b8c49a"/>
      <path d="M100 56 L116 74 L102 70 Z" fill="#a3b083"/>
      <circle cx="92" cy="52" r="3" fill="#f2e24a"/><circle cx="92" cy="52" r="1.2" fill="#111"/>
      <circle cx="108" cy="52" r="3" fill="#f2e24a"/><circle cx="108" cy="52" r="1.2" fill="#111"/>
      <path d="M90 72 h18" stroke="#333" stroke-width="2"/>
      <path d="M93 72 v4 M98 72 v4 M103 72 v4" stroke="#9aa4ab" stroke-width="2"/>
      <path d="M80 40 Q70 30 62 44 M120 40 Q132 28 140 44" stroke="#e8e8e8" stroke-width="3" fill="none"/>
      <path d="M140 120 L150 30" stroke="#6b4a2b" stroke-width="4"/>
    </svg>`,
  hut: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <circle cx="160" cy="22" r="10" fill="#efe3b0" opacity=".8"/>
      <path d="M86 84 L80 108 L70 112 M80 108 L82 114 M80 108 L88 112" stroke="#d98c2b" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M114 84 L120 108 L110 112 M120 108 L122 114 M120 108 L128 112" stroke="#d98c2b" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="72" y="50" width="56" height="36" fill="#7a5233"/>
      <path d="M72 58 h56 M72 66 h56 M72 74 h56 M72 82 h56" stroke="#5a3a22" stroke-width="1.5"/>
      <path d="M64 52 L100 22 L136 52 Z" fill="#5d4a2a"/>
      <rect x="92" y="60" width="16" height="12" fill="#f3c74f" class="flicker"/>
      <path d="M100 60 v12 M92 66 h16" stroke="#5a3a22" stroke-width="1.5"/>
      <path d="M20 112 h160" stroke="#e8dcc0" stroke-width="2" stroke-dasharray="2 8"/>
      <g fill="#e8dcc0"><circle cx="24" cy="102" r="4"/><circle cx="44" cy="102" r="4"/><circle cx="156" cy="102" r="4"/><circle cx="176" cy="102" r="4"/></g>
      <g stroke="#e8dcc0" stroke-width="2"><path d="M24 106 v6 M44 106 v6 M156 106 v6 M176 106 v6"/></g>
    </svg>`,
  gate: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M40 116 Q36 60 52 20" stroke="#e8e2d2" stroke-width="6" fill="none"/>
      <path d="M48 40 Q70 36 80 52 M46 60 Q66 58 74 72" stroke="#e8e2d2" stroke-width="2" fill="none"/>
      <g fill="#7f9a3f"><circle cx="80" cy="52" r="5"/><circle cx="74" cy="72" r="5"/><circle cx="54" cy="22" r="6"/></g>
      <rect x="96" y="44" width="8" height="72" fill="#5a3a22"/>
      <rect x="160" y="44" width="8" height="72" fill="#5a3a22"/>
      <path d="M104 52 h56 M104 100 h56 M104 52 L160 100" stroke="#7a5233" stroke-width="5"/>
      <circle cx="100" cy="40" r="6" fill="#e8dcc0"/><circle cx="164" cy="40" r="6" fill="#e8dcc0"/>
      <circle cx="98" cy="39" r="1.3" fill="#f3c74f"/><circle cx="102" cy="39" r="1.3" fill="#f3c74f"/>
      <circle cx="162" cy="39" r="1.3" fill="#f3c74f"/><circle cx="166" cy="39" r="1.3" fill="#f3c74f"/>
      <ellipse cx="134" cy="110" rx="12" ry="6" fill="#3d3530"/>
      <circle cx="146" cy="104" r="5" fill="#3d3530"/><path d="M147 100 l2 -5 l2 5" fill="#3d3530"/>
    </svg>`,
  cat: `<svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="0" y="100" width="200" height="20" fill="#5a3d2b" opacity=".3"/>
      <g transform="translate(60 10) scale(.9)">${"$CAT$"}</g>
      <path d="M140 110 Q160 80 150 60" stroke="#6f7377" stroke-width="6" fill="none" stroke-linecap="round"/>
    </svg>`,
  girl: `<svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="0" y="100" width="200" height="20" fill="#5a3d2b" opacity=".3"/>
      <rect x="30" y="40" width="40" height="60" fill="none" stroke="#7a5233" stroke-width="3"/>
      <path d="M34 50 h32 M34 60 h32 M34 70 h32 M34 80 h32" stroke="#c0392b" stroke-width="1"/>
      <g transform="translate(80 8) scale(.92)">${"$GIRL$"}</g>
    </svg>`,
  mortar: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M20 40 Q60 30 70 70" stroke="#c9b48a" stroke-width="1.5" fill="none" stroke-dasharray="3 4"/>
      <path d="M86 60 L118 60 L112 104 L92 104 Z" fill="#6b4a2b"/>
      <path d="M86 60 h32" stroke="#4a3220" stroke-width="3"/>
      <circle cx="102" cy="46" r="11" fill="#b8c49a"/>
      <path d="M102 45 L114 54 L103 52 Z" fill="#a3b083"/>
      <path d="M92 38 Q86 28 80 36 M112 38 Q120 26 126 36" stroke="#e8e8e8" stroke-width="3" fill="none"/>
      <path d="M118 30 L132 96" stroke="#8a6a44" stroke-width="4"/>
      <path d="M86 100 L62 112 M86 102 L60 106 M88 104 L66 118" stroke="#a88a5a" stroke-width="2"/>
      <path d="M140 80 q10 -6 20 0 q10 6 20 0" stroke="#c9b48a" fill="none" stroke-width="1.5" opacity=".6"/>
    </svg>`,
  forest: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <g fill="#2f4a33">
        <path d="M20 116 L40 30 L60 116 Z"/><path d="M50 116 L76 18 L102 116 Z"/>
        <path d="M96 116 L120 36 L144 116 Z"/><path d="M134 116 L160 22 L186 116 Z"/>
      </g>
      <g fill="#1f3324"><path d="M0 116 L14 60 L28 116 Z"/><path d="M176 116 L192 56 L208 116 Z"/></g>
      <circle cx="112" cy="70" r="2" fill="#f3c74f"/><circle cx="118" cy="70" r="2" fill="#f3c74f"/>
    </svg>`,
  cottage: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="64" y="56" width="72" height="50" fill="#a8743f"/>
      <path d="M56 58 L100 24 L144 58 Z" fill="#c9a24a"/>
      <path d="M60 54 L100 24 L140 54" stroke="#8f6b25" stroke-width="2" fill="none"/>
      <rect x="92" y="78" width="16" height="28" fill="#5a3a22"/>
      <rect x="72" y="66" width="14" height="12" fill="#f3c74f" class="flicker"/>
      <rect x="114" y="66" width="14" height="12" fill="#f3c74f" class="flicker"/>
      <rect x="118" y="30" width="8" height="18" fill="#7a5233"/>
      <path d="M122 28 q-6 -8 2 -14 q8 -6 0 -14" stroke="#c9c2b0" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M10 106 h180" stroke="#6a8a3e" stroke-width="3"/>
    </svg>`,
  apple: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="94" y="64" width="12" height="52" fill="#5a3a22"/>
      <ellipse cx="100" cy="46" rx="60" ry="34" fill="#3d6b3a"/>
      <g fill="#e6b422" stroke="#a87a10" stroke-width="1">
        <circle cx="70" cy="44" r="6"/><circle cx="96" cy="30" r="6"/><circle cx="124" cy="48" r="6"/>
        <circle cx="140" cy="36" r="6"/><circle cx="84" cy="60" r="6"/>
      </g>
    </svg>`,
  feather: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <defs><radialGradient id="glow"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>
      <circle cx="100" cy="60" r="56" fill="url(#glow)" class="flicker"/>
      <path d="M70 100 Q100 70 134 22" stroke="#7a3b10" stroke-width="2" fill="none"/>
      <path d="M134 22 Q150 50 104 84 Q96 60 134 22 Z" fill="#f08a24"/>
      <path d="M134 22 Q110 34 92 78 Q120 70 134 22 Z" fill="#f4c430"/>
      <circle cx="124" cy="44" r="5" fill="#c0392b"/>
    </svg>`,
  pillar: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M100 116 L20 70 M100 116 L100 60 M100 116 L180 70" stroke="#c9b48a" stroke-width="10" opacity=".45" stroke-linecap="round"/>
      <rect x="86" y="30" width="28" height="80" fill="#8c8a84"/>
      <path d="M86 30 Q100 18 114 30" fill="#8c8a84"/>
      <path d="M92 46 h16 M92 56 h12 M92 66 h16 M92 76 h10 M92 86 h14" stroke="#4d4b46" stroke-width="2"/>
    </svg>`,
  cages: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M10 14 h180" stroke="#5a3a22" stroke-width="5"/>
      ${[["#e6b422", 46, "#222"], ["#c9ccd1", 100, "#3a3a3a"], ["#b56a35", 154, "#f08a24"]].map(([c, x, b]) => `
        <path d="M${x} 14 v10" stroke="#5a3a22" stroke-width="2"/>
        <path d="M${x - 20} 50 Q${x} 18 ${x + 20} 50 V90 H${x - 20} Z" fill="none" stroke="${c}" stroke-width="2"/>
        <path d="M${x - 10} 30 V90 M${x} 26 V90 M${x + 10} 30 V90" stroke="${c}" stroke-width="1.2"/>
        <ellipse cx="${x}" cy="72" rx="9" ry="7" fill="${b}"/>
        <circle cx="${x + 6}" cy="64" r="4" fill="${b}"/>`).join("")}
      <circle cx="154" cy="70" r="20" fill="#ffd76a" opacity=".25" class="flicker"/>
    </svg>`,
  firebird: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <defs><radialGradient id="glow2"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>
      <circle cx="96" cy="56" r="56" fill="url(#glow2)" class="flicker"/>
      <path d="M60 64 Q40 90 20 96 Q50 100 70 76 Q50 110 46 116 Q80 100 84 74 Z" fill="#f08a24"/>
      <path d="M70 70 Q50 96 34 108 Q70 104 84 76 Z" fill="#c0392b" opacity=".8"/>
      <ellipse cx="96" cy="62" rx="26" ry="14" fill="#f4a024"/>
      <path d="M86 56 Q104 20 140 30 Q118 40 108 60 Z" fill="#f4c430"/>
      <circle cx="122" cy="50" r="9" fill="#f4a024"/>
      <path d="M130 48 l10 3 l-10 3 Z" fill="#7a3b10"/>
      <circle cx="124" cy="48" r="1.8" fill="#111"/>
      <path d="M118 41 l-2 -10 M122 41 l1 -11 M126 42 l4 -9" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
};

// Re-use the portrait shapes inside a couple of scenes.
const innerSvg = (svg) => svg.replace(/^\s*<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
SCENES.cat = SCENES.cat.replace("$CAT$", innerSvg(PORTRAITS.cat));
SCENES.girl = SCENES.girl.replace("$GIRL$", innerSvg(PORTRAITS.girl));

const SKULL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8c0 3 1.6 5 3 6v3h10v-3c1.4-1 3-3 3-6a8 8 0 0 0-8-8z" fill="currentColor"/><circle cx="9" cy="11" r="2" fill="var(--bg)"/><circle cx="15" cy="11" r="2" fill="var(--bg)"/><path d="M10 19v2M12 19v2M14 19v2" stroke="var(--bg)" stroke-width="1"/></svg>`;

// ---------------------------------------------------------------------------
// Pixel-art renderer: draws an SVG onto a tiny canvas, snaps every pixel to a
// small retro palette, and lets CSS scale it up with hard edges.
const RETRO_PALETTE = [
  [0, 0, 0], [255, 255, 255], [170, 170, 170], [85, 85, 85],
  [255, 85, 85], [170, 0, 0], [255, 255, 85], [170, 85, 0],
  [85, 255, 85], [0, 170, 0], [85, 255, 255], [0, 170, 170],
  [255, 85, 255], [170, 0, 170], [85, 85, 255], [0, 0, 170],
  [255, 204, 153], [170, 204, 136], [34, 68, 34], [119, 68, 34], [204, 153, 51],
];

function nearestColor(r, g, b) {
  let best = RETRO_PALETTE[0], bestD = Infinity;
  for (const c of RETRO_PALETTE) {
    const d = (r - c[0]) ** 2 * 0.3 + (g - c[1]) ** 2 * 0.59 + (b - c[2]) ** 2 * 0.11;
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

function pixelArt(svg, w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.className = "pixel";
  canvas.setAttribute("aria-hidden", "true");
  const src = svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);
  const img = new Image();
  img.onload = () => {
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    try {
      const data = ctx.getImageData(0, 0, w, h);
      const px = data.data;
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 110) { px[i + 3] = 0; continue; }
        const [r, g, b] = nearestColor(px[i], px[i + 1], px[i + 2]);
        px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = 255;
      }
      ctx.putImageData(data, 0, 0);
    } catch { /* some browsers block reading SVG pixels; the scaled image still looks blocky */ }
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
  return canvas;
}
