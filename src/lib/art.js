/**
 * Hand-drawn product illustrations, returned as SVG markup strings.
 * They stand in for product photos until you add real ones (products.js → photo).
 * Every illustration is drawn on a 200 × 160 canvas.
 */
export const shadow = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.11}" fill="#1D2711" opacity=".14"/>`;

const flower = (x, y, r, c, n = 6) => {
  let s = '';
  for (let i = 0; i < n; i++) s += `<ellipse cx="${x}" cy="${y - r * 0.55}" rx="${r * 0.42}" ry="${r * 0.62}" fill="${c}" transform="rotate(${(i * 360) / n} ${x} ${y})"/>`;
  return s + `<circle cx="${x}" cy="${y}" r="${r * 0.32}" fill="#F2C14E"/>`;
};
const rose = (x, y, r, c, d) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.55} ${y + r * 0.1}Q${x} ${y - r * 0.8} ${x + r * 0.55} ${y}Q${x + r * 0.1} ${y + r * 0.6} ${x - r * 0.25} ${y - r * 0.1}Q${x} ${y - r * 0.35} ${x + r * 0.2} ${y}" fill="none" stroke="${d}" stroke-width="${r * 0.16}" stroke-linecap="round"/>`;
const leaf = (x, y, a, s, c) =>
  `<path d="M0 0Q${7 * s} ${-11 * s} 0 ${-24 * s}Q${-7 * s} ${-11 * s} 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
const bow = (x, y, c) =>
  `<path d="M${x} ${y}l-16-9v18zM${x} ${y}l16-9v18z" fill="${c}"/><path d="M${x} ${y}l-8 16M${x} ${y}l8 16" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.6" fill="#fff" opacity=".4"/>`;
export const flame = (x, y) =>
  `<path d="M${x} ${y - 12}q6 7 0 12q-6-5 0-12z" fill="#F2A93B"/><path d="M${x} ${y - 7}q3 4 0 7q-3-3 0-7z" fill="#FCE38A"/>`;

export const DRAW = {
  basket: (o, withShadow = true) => `${withShadow ? shadow(100, 148, 68) : ''}<path d="M52 96Q100 20 148 96" fill="none" stroke="#6E4524" stroke-width="7" stroke-linecap="round"/>
${leaf(70, 92, -40, 1.3, '#4E6B2A')}${leaf(136, 92, 35, 1.2, '#5F7F33')}
<rect x="114" y="34" width="18" height="62" rx="6" fill="${o.bottle || '#2F4419'}"/><rect x="118" y="22" width="10" height="16" rx="2" fill="${o.bottle || '#2F4419'}"/><rect x="114" y="58" width="18" height="16" fill="#EADDB0"/>
<rect x="52" y="56" width="40" height="38" rx="4" fill="${o.box || '#7A4A28'}" transform="rotate(-10 72 75)"/><path d="M50 66l40-7" stroke="#F2E3C6" stroke-width="3" transform="rotate(-2 72 75)"/>
<rect x="92" y="62" width="20" height="32" rx="4" fill="#F5ECD8"/>${flame(102, 62)}
${flower(80, 54, 13, o.f1 || '#F4B6B0')}${rose(146, 62, 11, o.f2 || '#C44D56', '#8E2E38')}${flower(62, 74, 9, o.f3 || '#FFFFFF')}
<path d="M34 92H166L152 142Q100 152 48 142Z" fill="#A06E40"/><path d="M34 92H166L162 105H38Z" fill="#C08A55"/>
<g stroke="#7E5330" stroke-width="2" opacity=".55"><path d="M42 116H158M45 128H155M48 139H152"/></g>
<path d="M124 105H162L152 142Q138 146 120 147Z" fill="#000" opacity=".12"/>${bow(100, 106, o.rib || '#2F4419')}`,

  bouquet: (o) => `${shadow(100, 150, 40)}${leaf(70, 72, -50, 1.4, '#4E6B2A')}${leaf(132, 70, 48, 1.4, '#5F7F33')}${leaf(100, 52, 0, 1.2, '#4E6B2A')}
${o.roses
    ? [[78, 62], [100, 50], [122, 62], [90, 78], [112, 78], [66, 82], [134, 82]].map(([x, y]) => rose(x, y, 13, o.c1, o.c2)).join('')
    : [[76, 62, 15], [102, 48, 16], [126, 62, 15], [90, 80, 12], [114, 80, 13]].map(([x, y, r], i) => flower(x, y, r, i % 2 ? o.c1 : o.c2, 8)).join('')}
<path d="M52 82L148 82L106 152L94 152Z" fill="${o.paper}"/><path d="M100 82L148 82L106 152L100 152Z" fill="#000" opacity=".08"/><path d="M52 82l14 10 12-8 12 9 10-8 12 9 12-8 12 8 12-12" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>
${bow(100, 124, o.rib)}`,

  cake: (o) => `${shadow(100, 148, 70)}<ellipse cx="100" cy="141" rx="70" ry="8" fill="#E9E4D3"/>
<rect x="44" y="94" width="112" height="46" rx="7" fill="${o.c1}"/><path d="M44 102q0-8 8-8h96q8 0 8 8v4q-6 8-12 0t-12 2-12-2-12 4-12-4-12 2-12-2-12 4-12-4z" fill="${o.ic}"/>
<rect x="64" y="58" width="72" height="40" rx="7" fill="${o.c2}"/><path d="M64 66q0-8 8-8h56q8 0 8 8v3q-6 8-12 0t-12 3-12-3-12 3-12-3z" fill="${o.ic}"/>
<path d="M128 94h28v46h-28z" fill="#000" opacity=".08"/>
${[82, 100, 118].map((x) => `<rect x="${x - 3}" y="40" width="6" height="18" rx="2" fill="#F7EFD9"/>${flame(x, 40)}`).join('')}
${[56, 76, 96, 116, 136].map((x, i) => `<circle cx="${x + 8}" cy="122" r="4.5" fill="${i % 2 ? o.dot : '#fff'}" opacity=".9"/>`).join('')}`,

  plant: (o) => `${shadow(100, 148, 46)}${o.snake
    ? [[-14, 1.9], [0, 2.6], [14, 2.1], [-26, 1.4], [28, 1.5]].map(([a, s]) => `<path d="M0 0Q10 ${-20 * s} 0 ${-40 * s}Q-10 ${-20 * s} 0 0Z" fill="#3E5A1E" transform="translate(100 98) rotate(${a})"/><path d="M0 -6L0 ${-36 * s}" stroke="#C9D88A" stroke-width="2" transform="translate(100 98) rotate(${a})"/>`).join('')
    : `<path d="M100 98V60M100 76l-22-16M100 70l20-18M100 86l26-6" stroke="#6E5A2A" stroke-width="4" stroke-linecap="round"/>${[[78, 58], [70, 52], [82, 48], [122, 50], [128, 42], [114, 42], [128, 78], [136, 72], [100, 56], [94, 48], [106, 46]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${i % 2 ? '#5E8A2E' : '#4A7224'}" transform="rotate(${i * 31} ${x} ${y})"/>`).join('')}`}
<path d="M66 98H134L124 146H76Z" fill="${o.pot}"/><rect x="60" y="92" width="80" height="13" rx="4" fill="${o.rim}"/><path d="M110 105H134L124 146H106Z" fill="#000" opacity=".1"/>`,

  choco: (o) => `${shadow(100, 150, 72)}<g transform="rotate(-9 100 60)"><rect x="40" y="26" width="120" height="52" rx="7" fill="${o.lid}"/><rect x="92" y="26" width="16" height="52" fill="${o.rib}"/></g>
<rect x="34" y="84" width="132" height="60" rx="7" fill="${o.lid}"/><rect x="42" y="90" width="116" height="48" rx="4" fill="#3A2416"/>
${[0, 1, 2, 3].map((c) => [0, 1].map((r) => {
    const x = 57 + c * 29, y = 103 + r * 22, k = (c + r) % 3;
    return `<circle cx="${x}" cy="${y}" r="9.5" fill="${['#5A3220', '#C9A06A', '#7B3B2C'][k]}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="#fff" opacity=".25"/>`;
  }).join('')).join('')}`,

  candle: (o) => `${shadow(100, 148, 62)}${[[70, '#F5ECD8', 62, 'A &amp; R'], [128, '#E6EDC6', 50, '2026']].map(([x, c, h, t]) =>
    `<rect x="${x - 24}" y="${144 - h}" width="48" height="${h}" rx="8" fill="${c}"/><rect x="${x - 24}" y="${150 - h * 0.75}" width="48" height="22" fill="${o.band}"/><text x="${x}" y="${165 - h * 0.75}" text-anchor="middle" font-family="Fraunces,serif" font-size="13" fill="#F5ECD8">${t}</text><rect x="${x - 1.5}" y="${132 - h}" width="3" height="12" fill="#2b2b2b"/>${flame(x, 132 - h)}`).join('')}${leaf(150, 144, 30, 1, '#4E6B2A')}`,
};

/** Full <svg> markup for a product's illustration. */
export const productArt = (p) => `<svg viewBox="0 0 200 160" aria-hidden="true">${DRAW[p.art](p.look)}</svg>`;
