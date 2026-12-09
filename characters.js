// Rough draft art: very basic shapes, to be replaced later.

const stick = (head, extra = "") => `
  <svg viewBox="0 0 100 100">
    <circle cx="50" cy="30" r="14" fill="${head}" stroke="#fff" stroke-width="3"/>
    <circle cx="45" cy="28" r="1.5"/><circle cx="55" cy="28" r="1.5"/>
    <path d="M50 44 V72 M50 52 L34 62 M50 52 L66 62 M50 72 L38 92 M50 72 L62 92" stroke="#fff" stroke-width="4" fill="none"/>
    ${extra}
  </svg>`;

const PORTRAITS = {
  girl: stick("#fff", `<path d="M36 26 L50 12 L64 26 Z" fill="red"/>`),
  prince: stick("#fff", `<rect x="40" y="10" width="20" height="8" fill="gold" stroke="#fff"/>`),
  cat: `
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="24" fill="#999" stroke="#fff" stroke-width="3"/>
      <path d="M30 36 L32 16 L44 28 Z M70 36 L68 16 L56 28 Z" fill="#999" stroke="#fff" stroke-width="3"/>
      <circle cx="42" cy="46" r="3" fill="green"/><circle cx="58" cy="46" r="3" fill="green"/>
      <path d="M44 60 Q50 64 56 60" stroke="#fff" fill="none"/>
    </svg>`,
};

const box = (inner) => `<svg viewBox="0 0 200 120">${inner}</svg>`;

const SCENES = {
  yaga: box(`<circle cx="100" cy="40" r="18" fill="#9c9" stroke="#fff"/><path d="M100 58 V96 M100 70 L80 84 M100 70 L120 84 M100 96 L86 116 M100 96 L114 116" stroke="#fff" stroke-width="3"/><text fill="#fff" font-family="Helvetica, Arial, sans-serif" x="100" y="12" font-size="10" text-anchor="middle">baba yaga</text>`),
  hut: box(`<rect x="70" y="40" width="60" height="44" fill="#a65" stroke="#fff"/><path d="M64 40 L100 14 L136 40 Z" fill="#743" stroke="#fff"/><path d="M86 84 V112 M114 84 V112" stroke="orange" stroke-width="4"/>`),
  gate: box(`<rect x="60" y="40" width="80" height="60" fill="none" stroke="#fff" stroke-width="3"/><path d="M60 40 L140 100" stroke="#fff" stroke-width="3"/><text fill="#fff" font-family="Helvetica, Arial, sans-serif" x="100" y="114" font-size="10" text-anchor="middle">gate</text>`),
  cat: box(`<g transform="translate(60 10)">${PORTRAITS.cat.replace(/<\/?svg[^>]*>/g, "")}</g>`),
  girl: box(`<g transform="translate(55 10)">${PORTRAITS.girl.replace(/<\/?svg[^>]*>/g, "")}</g>`),
  mortar: box(`<path d="M80 50 H120 L114 100 H86 Z" fill="#864" stroke="#fff"/><circle cx="100" cy="38" r="12" fill="#9c9" stroke="#fff"/><path d="M124 20 L134 100" stroke="#fff" stroke-width="3"/>`),
  forest: box(`<path d="M30 110 L50 30 L70 110 Z M80 110 L100 20 L120 110 Z M130 110 L150 30 L170 110 Z" fill="green" stroke="#fff"/>`),
  cottage: box(`<rect x="70" y="50" width="60" height="50" fill="#c96" stroke="#fff"/><path d="M64 50 L100 20 L136 50 Z" fill="#963" stroke="#fff"/><rect x="92" y="74" width="16" height="26" fill="#630"/>`),
  apple: box(`<rect x="94" y="60" width="12" height="54" fill="#630"/><circle cx="100" cy="46" r="34" fill="green" stroke="#fff"/><circle cx="86" cy="40" r="5" fill="gold"/><circle cx="110" cy="52" r="5" fill="gold"/><circle cx="104" cy="30" r="5" fill="gold"/>`),
  feather: box(`<path d="M70 100 Q100 60 130 20" stroke="orange" stroke-width="8" fill="none"/>`),
  pillar: box(`<rect x="88" y="30" width="24" height="80" fill="#aaa" stroke="#fff"/><text fill="#fff" font-family="Helvetica, Arial, sans-serif" x="100" y="22" font-size="10" text-anchor="middle">pillar</text>`),
  cages: box(`<rect x="30" y="40" width="30" height="40" fill="none" stroke="gold" stroke-width="2"/><rect x="85" y="40" width="30" height="40" fill="none" stroke="#aaa" stroke-width="2"/><rect x="140" y="40" width="30" height="40" fill="none" stroke="#b63" stroke-width="2"/><circle cx="155" cy="62" r="8" fill="orange"/>`),
  firebird: box(`<ellipse cx="100" cy="60" rx="30" ry="16" fill="orange" stroke="#fff"/><circle cx="130" cy="48" r="9" fill="orange" stroke="#fff"/><path d="M70 60 L40 80 L46 60 Z" fill="red"/>`),
};

const SKULL = "X";

// In the rough draft the art is shown as a plain image (no pixel effect yet).
function pixelArt(svg, w, h) {
  const img = document.createElement("img");
  img.className = "pixel";
  img.alt = "";
  img.src = "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '));
  return img;
}
