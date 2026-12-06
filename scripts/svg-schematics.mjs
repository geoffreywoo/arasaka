// Zero-dependency bespoke inline SVG schematics, maps, and official seals.
const esc = v => String(v).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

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

export function engramPipelineSvg(lang) {
  const title = lang === "ja" ? "魂の継承 3段階システム構成図" : "Secure Your Soul Three-Stage Continuity Architecture";
  const stageNames = lang === "ja"
    ? ["01 神経採取", "02 神輿格納", "03 RELIC 接続"]
    : ["01 SYNAPTIC CAPTURE", "02 MIKOSHI CONTAINMENT", "03 RELIC INTERFACE"];
  return `<svg class="engram-svg" viewBox="0 0 920 220" role="img" aria-label="${esc(title)}">
    <defs>
      <pattern id="grid-20" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      </pattern>
      <linearGradient id="trace-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#D91E18" stop-opacity="0.35"/>
        <stop offset="50%" stop-color="#FF4D45" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#C9A45C" stop-opacity="0.9"/>
      </linearGradient>
    </defs>
    <rect width="920" height="220" fill="url(#grid-20)"/>
    <!-- Optical signal bus -->
    <line x1="255" y1="110" x2="345" y2="110" stroke="url(#trace-grad)" stroke-width="2" class="pipeline-bus" data-bus="1"/>
    <line x1="575" y1="110" x2="665" y2="110" stroke="url(#trace-grad)" stroke-width="2" class="pipeline-bus" data-bus="2"/>
    <circle cx="300" cy="110" r="3" fill="#FF4D45"/>
    <circle cx="620" cy="110" r="3" fill="#C9A45C"/>
    <!-- Stage 01 -->
    <g class="pipeline-node is-active" data-stage-node="0">
      <polygon points="35,40 243,40 255,52 255,180 35,180" fill="#141619" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <line x1="35" y1="40" x2="243" y2="40" stroke="#D91E18" stroke-width="2.5"/>
      <circle cx="62" cy="76" r="10" fill="none" stroke="#FF4D45" stroke-width="1.5"/>
      <circle cx="62" cy="76" r="3" fill="#FF4D45"/>
      <text x="82" y="80" fill="#A6ABB3" font-family="'IBM Plex Mono', monospace" font-size="11">${esc(stageNames[0])}</text>
      <text x="52" y="122" fill="#F3F4F6" font-family="'IBM Plex Sans', sans-serif" font-size="18" font-weight="600">${lang === "ja" ? "神経記録採取" : "Lossless Sampling"}</text>
      <text x="52" y="148" fill="#6E747E" font-family="'IBM Plex Mono', monospace" font-size="10">14T SYNAPTIC WEIGHTS</text>
    </g>
    <!-- Stage 02 -->
    <g class="pipeline-node" data-stage-node="1">
      <polygon points="345,40 563,40 575,52 575,180 345,180" fill="#141619" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <line x1="345" y1="40" x2="563" y2="40" stroke="#D91E18" stroke-width="2.5"/>
      <rect x="364" y="67" width="16" height="16" fill="none" stroke="#FF4D45" stroke-width="1.5"/>
      <rect x="369" y="72" width="6" height="6" fill="#FF4D45"/>
      <text x="390" y="80" fill="#A6ABB3" font-family="'IBM Plex Mono', monospace" font-size="11">${esc(stageNames[1])}</text>
      <text x="362" y="122" fill="#F3F4F6" font-family="'IBM Plex Sans', sans-serif" font-size="18" font-weight="600">${lang === "ja" ? "神輿・隔絶保管" : "Mikoshi Vault"}</text>
      <text x="362" y="148" fill="#6E747E" font-family="'IBM Plex Mono', monospace" font-size="10">AIR-GAPPED // BLACK ICE</text>
    </g>
    <!-- Stage 03 -->
    <g class="pipeline-node" data-stage-node="2">
      <polygon points="665,40 873,40 885,52 885,180 665,180" fill="#141619" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <line x1="665" y1="40" x2="873" y2="40" stroke="#C9A45C" stroke-width="2.5"/>
      <polygon points="692,66 700,75 692,84 684,75" fill="none" stroke="#C9A45C" stroke-width="1.5"/>
      <text x="710" y="80" fill="#A6ABB3" font-family="'IBM Plex Mono', monospace" font-size="11">${esc(stageNames[2])}</text>
      <text x="682" y="122" fill="#F3F4F6" font-family="'IBM Plex Sans', sans-serif" font-size="18" font-weight="600">${lang === "ja" ? "Relic 2.0 接続" : "Relic 2.0 Biochip"}</text>
      <text x="682" y="148" fill="#C9A45C" font-family="'IBM Plex Mono', monospace" font-size="10">1,024-PIN GOLD BUS</text>
    </g>
  </svg>`;
}

export function operationsMapSvg(hubs, lang) {
  const title = lang === "ja" ? "荒坂 世界拠点・軌道防衛地図" : "Arasaka Global Operations & Orbital Command Projection";
  // Minimalist Pacific-centered strategic vector contours (abstracted continental silhouettes)
  const paths = [
    // Europe / Eurasia west edge
    "M20,120 L70,108 L105,126 L126,158 L95,186 L62,175 L35,152 Z",
    // East Asia & Japan Archipelago
    "M148,132 L212,124 L232,146 L218,195 L188,225 L162,218 L150,178 Z",
    "M240,174 L250,188 L244,208 L234,205 L236,184 Z",
    // Australia & Oceania hint
    "M255,286 L310,278 L322,315 L278,328 L250,308 Z",
    // North America West Coast (Night City Pacific Rim)
    "M580,108 L698,118 L735,168 L690,224 L636,245 L605,212 L592,165 Z",
    // South America curve
    "M685,260 L752,272 L740,342 L704,358 L678,308 Z",
  ];
  const lines = [
    [245, 192, 425, 222],
    [425, 222, 615, 196],
    [245, 192, 78, 145],
    [245, 192, 224, 205],
    [245, 192, 470, 78],
    [615, 196, 470, 78],
  ];
  return `<svg class="ops-map-svg" viewBox="0 0 800 380" role="img" aria-label="${esc(title)}">
    <defs>
      <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="380" fill="#070809"/>
    <rect width="800" height="380" fill="url(#map-grid)"/>
    <!-- Orbital terminator arc -->
    <path d="M 40 112 Q 400 22 760 118" fill="none" stroke="rgba(201,164,92,0.35)" stroke-width="1" stroke-dasharray="4 5"/>
    <text x="470" y="54" text-anchor="middle" fill="#6E747E" font-family="'IBM Plex Mono', monospace" font-size="9" letter-spacing="2">LOW EARTH ORBIT // 420 KM</text>
    <!-- Landmass plates -->
    <g fill="#141619" stroke="rgba(255,255,255,0.12)" stroke-width="1">
      ${paths.map(d => `<path d="${d}"/>`).join("")}
    </g>
    <!-- Command vector links -->
    <g stroke="#D91E18" stroke-opacity="0.42" stroke-width="1.2" stroke-dasharray="3 4">
      ${lines.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join("")}
    </g>
    <!-- Hub markers -->
    ${hubs
      .map(
        (h, i) => `<g class="map-hub${i === 0 ? " is-active" : ""}" data-map-hub="${esc(h.id)}">
          <circle cx="${h.x}" cy="${h.y}" r="14" fill="rgba(217,30,24,0.14)" class="map-pulse"/>
          <circle cx="${h.x}" cy="${h.y}" r="4.5" fill="${h.id === "hub-orbital" ? "#C9A45C" : "#FF4D45"}"/>
          <text x="${h.x + 11}" y="${h.y + 4}" fill="#F3F4F6" font-family="'IBM Plex Mono', monospace" font-size="10">${esc(h.code)}</text>
        </g>`
      )
      .join("")}
  </svg>`;
}
