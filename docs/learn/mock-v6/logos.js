// Logo: teen finalist. Rang ke gradient ek hi baar, final.html ke #lgd me. Mor pankh default hai.
{
const dr = (cx, cy, r, f) => `<path fill="${f}" d="M${cx - r} ${cy + r}V${cy}A${r} ${r} 0 1 1 ${cx} ${cy + r}Z"/>`, P0 = 'M11 61V26a23 23 0 1 1 23 23c-4.500 0-8.200-1-11.500-3v4.500C22.500 57 18 61 11 61Z';
const pankh = (a, b, c, d) => `<path fill="${a}" d="${P0}"/>${dr(34.5, 25.5, 14.5, b)}${dr(35.2, 25, 9.6, c)}<circle cx="36" cy="24.300" r="5" fill="${d}"/>`;
const M = {
  pankh: ['Mor pankh', 'A P with the eye of a peacock feather', pankh('url(#lg-a)', 'url(#lg-b)', 'url(#lg-c)', 'url(#lg-d)')],
  ribbon: ['Ribbon', 'One folded band, three planes of blue', '<path fill="url(#lg-e)" d="M10 17 23.500 5v43L10 60Z"/><path fill="url(#lg-f)" d="M10 17 23.500 5H37c11 0 19 7 19 17.500H42.500c0-3.500-2.500-5.500-6-5.500Z"/><path fill="url(#lg-g)" d="M56 22.500C56 33 48 40.500 37 40.500H27V28h9.500c3.500 0 6-2 6-5.500Z"/>'],
  udaan: ['Udaan', 'A P cut by a rising path', '<path fill="url(#lg-h)" d="M9 9a5 5 0 0 1 5-5h22c12.500 0 20.500 8 20.500 19S48.500 42 36 42H26l15.200-15.200a5 5 0 0 0-7-7L9 45Z"/><path fill="url(#lg-c)" d="M9 50.500 23 36.500V47c0 7.500-6 13-14 13Z"/>'],
};
window.LOGO = { all: M, svg: (k = 'pankh', cls = 'mark m5') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${(M[k] ?? M.pankh)[2]}</svg>`,
  // Neele ya rangeen zameen par: P safed, aankh waisi hi
  light: (k = 'pankh', cls = 'mark m5') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${k === 'pankh' ? pankh('#fff', 'url(#lg-b)', 'url(#lg-c)', 'url(#lg-d)') : (M[k] ?? M.pankh)[2].replace(/url\(#lg-[efgh]\)/g, '#fff')}</svg>`,
  one: (c, cls = 'mark m5') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><path fill="${c}" fill-rule="evenodd" d="${P0}M20 40V25.500a14.500 14.500 0 1 1 14.500 14.500Z"/><path fill="${c}" fill-rule="evenodd" d="M25.600 34.600V25a9.600 9.600 0 1 1 9.600 9.600ZM41 24.300a5 5 0 1 0-10 0 5 5 0 1 0 10 0Z"/></svg>`,
  app: (k = 'pankh', cls = '') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="${k === 'pankh' ? 'url(#lg-a)' : '#fff'}"/><g transform="translate(10.500 7.500) scale(.75)">${k === 'pankh' ? pankh('#fff', 'url(#lg-b)', 'url(#lg-c)', 'url(#lg-d)') : M[k][2]}</g></svg>`,
  part: i => `<svg viewBox="0 0 64 64" aria-hidden="true">${[`<path fill="url(#lg-a)" d="${P0}"/>`, dr(34.5, 25.5, 22, 'url(#lg-b)') + dr(35.2, 25, 14.500, 'url(#lg-c)'), dr(34, 28, 20, 'url(#lg-c)') + '<circle cx="35" cy="27" r="10.500" fill="url(#lg-d)"/>'][i]}</svg>`,
  // Pankh ka pankha: footer, cover aur login ke peeche
  fan: (n = 17, o = {}) => { const { w = 1200, h = 420, r = 400, spread = 168, rows = 3, cls = '', dy = 0 } = o, out = []; for (let j = rows - 1; j >= 0; j--) { const R = r * (1 - j * 0) - (rows - 1 - j) * 92, k = n - (rows - 1 - j) * 3; for (let i = 0; i < k; i++) { const a = -spread / 2 + spread * (k === 1 ? .5 : i / (k - 1)), s = 1 - (rows - 1 - j) * .14; out.push(`<g transform="rotate(${a.toFixed(1)} ${w / 2} ${h + dy}) translate(${w / 2} ${h + dy - R})"><path class="fs" d="M0 ${26 * s}V${R}"/><g transform="scale(${s}) rotate(45)"><path class="f1" d="M30 30V0A30 30 0 1 0 0 30Z"/><path class="f2" d="M19 19V0A19 19 0 1 0 0 19Z"/><path class="f3" d="M12 12V0A12 12 0 1 0 0 12Z"/><circle class="f4" r="6"/></g></g>`) } } return `<svg class="fan ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out.join('')}</svg>` },
};
}
