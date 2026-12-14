// Zero-dependency bespoke inline SVG schematics, maps, and official seals.
const esc = (v) =>
  String(v).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function hankoSealSvg(lang) {
  const label = lang === "ja" ? "荒坂文書管理室 印" : "ARASAKA RECORDS OFFICE SEAL";
  return `<svg class="hanko-seal" viewBox="0 0 88 88" width="88" height="88" role="img" aria-label="${esc(label)}">
    <rect x="4" y="4" width="80" height="80" fill="none" stroke="currentColor" stroke-width="3.2"/>
    <rect x="9" y="9" width="70" height="70" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="44" y1="9" x2="44" y2="79" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/>
    <text x="61" y="29" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="16" font-weight="700" fill="currentColor">荒</text>
    <text x="61" y="51" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="16" font-weight="700" fill="currentColor">坂</text>
    <text x="61" y="72" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="15" font-weight="700" fill="currentColor">印</text>
    <text x="27" y="29" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="15" font-weight="700" fill="currentColor">文</text>
    <text x="27" y="51" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="15" font-weight="700" fill="currentColor">書</text>
    <text x="27" y="72" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="15" font-weight="700" fill="currentColor">室</text>
  </svg>`;
}

export function operationsMapSvg(hubs, lang) {
  const points = [
    [162, 132],
    [98, 196],
    [276, 132],
    [394, 132],
    [50, 132],
    [276, 40],
  ];
  const labels =
    lang === "ja"
      ? ["東京", "大阪・千葉", "太平洋", "ナイトシティ", "フランクフルト", "低軌道"]
      : ["Tokyo", "Osaka / Chiba", "Pacific", "Night City", "Frankfurt", "Low orbit"];
  return `<svg class="ops-map-svg" viewBox="0 0 450 246" aria-hidden="true">
    <rect x="0" width="450" height="79" fill="#1a2027"/>
    <g stroke="#838e9b" stroke-width="2" fill="none">
      <path d="M50 132 H394 M162 132 L98 196"/>
      <path d="M162 132 L254 40 H298 L394 132" stroke-dasharray="4 5"/>
    </g>
    ${hubs
      .map((h, i) => {
        const [x, y] = points[i];
        return `<g class="map-hub" data-map-hub="${esc(h.id)}" transform="translate(${x} ${y})">
        <circle r="17" fill="transparent" class="map-pulse"/>
        <circle r="6" fill="#f4f4f4" stroke="#121314" stroke-width="2"/>
        <text y="33" text-anchor="middle" font-family="sans-serif" font-size="15" fill="white">${labels[i]}</text>
      </g>`;
      })
      .join("")}
  </svg>`;
}
