// Builds the README images. No dependencies.
//   node scripts/build.mjs            hero and waveform (needs GITHUB_TOKEN)
//   node scripts/build.mjs --hero     hero only
import { writeFile } from 'node:fs/promises';

const LOGIN = 'Priska997';
const THEMES = {
  light: { ink: '#1f2328', soft: '#59636e', line: '#d1d9e0', panel: '#ffffff', quiet: '#eff2f5', voice: '#c2410c', tint: '#ffe8dc', ok: '#1a7f37' },
  dark: { ink: '#f0f6fc', soft: '#9198a1', line: '#3d444d', panel: '#151b23', quiet: '#212830', voice: '#ff8f5e', tint: '#4a2413', ok: '#3fb950' },
};
const FONT = `font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;`;

// ---- Hero: one spoken request, carried out and checked -------------------
const LOOP = 14; // seconds
const pct = (s) => `${((s / LOOP) * 100).toFixed(2)}%`;
// Visible from `at` until the loop fades out. Without animation everything
// stays in its final state, which is also what reduced-motion visitors see.
const appear = (name, at, from = 'opacity: 0') =>
  `@keyframes ${name} { 0%, ${pct(at)} { ${from}; } ${pct(at + 0.35)}, ${pct(13.3)} { opacity: 1; transform: none; } ${pct(13.8)}, 100% { opacity: 0; transform: none; } }`;

function hero(c) {
  const words = 'Move standup to ten and tell the team.'.split(' ');
  const wordCss = words.map((_, i) => {
    const at = 0.4 + i * 0.28;
    return `@keyframes w${i} { 0%, ${pct(at)} { fill-opacity: 0; } ${pct(at + 0.15)}, ${pct(13.3)} { fill-opacity: 1; } ${pct(13.8)}, 100% { fill-opacity: 0; } } .w${i} { animation-name: w${i}; }`;
  }).join('\n      ');
  const heights = [10, 22, 34, 18, 40, 26, 14, 30, 12];
  const bars = heights.map((h, i) =>
    `<rect class="bar b${i % 3}" x="${24 + i * 7}" y="${46 - h / 2}" width="4" height="${h}" rx="2"/>`).join('');
  const check = (cls, x, y, text) => `<g class="a ${cls}"><path d="M${x} ${y - 5}l4.5 4.5 8-9" fill="none" stroke="${c.ok}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="${x + 20}" y="${y}" fill="${c.soft}" font-size="15">${text}</text></g>`;
  const hour = (y, label) => `<text x="44" y="${y + 5}" fill="${c.soft}" font-size="14">${label}</text><line x1="92" x2="396" y1="${y}" y2="${y}" stroke="${c.line}"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 404" role="img" aria-labelledby="t d">
  <title id="t">A voice agent at work</title>
  <desc id="d">Someone says: move standup to ten and tell the team. The agent moves the calendar event, sends the message, checks both, and only then says it is done.</desc>
  <style>
    text { ${FONT} }
    .bar { fill: ${c.voice}; transform-box: fill-box; transform-origin: center; }
    @media (prefers-reduced-motion: no-preference) {
      .a, .w { animation-duration: ${LOOP}s; animation-iteration-count: infinite; animation-timing-function: ease-out; animation-fill-mode: both; }
      .bar { animation: ${LOOP}s ease-in-out infinite; }
      ${[0, 1, 2].map((k) => {
        const steps = [];
        for (let s = 0.4, i = 0; s < 2.8; s += 0.2, i++) steps.push(`${pct(s)} { transform: scaleY(${[0.35, 1, 0.6, 0.9][(i + k * 2 + (i % 3) * k) % 4]}); }`);
        return `@keyframes talk${k} { 0% { transform: scaleY(.12); } ${steps.join(' ')} ${pct(3)}, 100% { transform: scaleY(.12); } } .b${k} { animation-name: talk${k}; }`;
      }).join('\n      ')}
      ${wordCss}
      @keyframes move { 0%, ${pct(4)} { transform: translateY(-62px); } ${pct(4.9)}, ${pct(13.8)} { transform: none; } ${pct(13.9)}, 100% { transform: translateY(-62px); } }
      .move { animation-name: move; animation-timing-function: ease-in-out; }
      @keyframes nine { 0%, ${pct(4.75)} { opacity: 1; } ${pct(4.9)}, ${pct(13.8)} { opacity: 0; } ${pct(13.9)}, 100% { opacity: 1; } }
      @keyframes ten { 0%, ${pct(4.75)} { opacity: 0; } ${pct(4.9)}, ${pct(13.8)} { opacity: 1; } ${pct(13.9)}, 100% { opacity: 0; } }
      .nine { animation-name: nine; } .ten { animation-name: ten; }
      @keyframes cursor {
        0%, ${pct(2.9)} { transform: translate(-60px, 60px); opacity: 0; }
        ${pct(3.2)} { transform: translate(-60px, 60px); opacity: 1; }
        ${pct(3.8)}, ${pct(4)} { transform: translate(-434px, -96px); }
        ${pct(4.9)}, ${pct(5.4)} { transform: translate(-434px, -34px); }
        ${pct(6.2)}, ${pct(13.3)} { transform: none; opacity: 1; }
        ${pct(13.8)}, 100% { transform: none; opacity: 0; }
      }
      .cursor { animation-name: cursor; animation-timing-function: ease-in-out; }
      ${appear('msg', 6.4, 'opacity: 0; transform: translateY(10px)')} .msg { animation-name: msg; }
      ${appear('c1', 5.2)} .c1 { animation-name: c1; }
      ${appear('c2', 7.2)} .c2 { animation-name: c2; }
      ${appear('done', 8.2, 'opacity: 0; transform: translateY(6px)')} .done { animation-name: done; }
    }
  </style>

  ${bars}
  <text x="104" y="55" font-size="27" font-weight="600" fill="${c.ink}">${words.map((w, i) => `<tspan class="w w${i}">${w}${i < words.length - 1 ? ' ' : ''}</tspan>`).join('')}</text>

  <rect x="24" y="92" width="388" height="218" rx="10" fill="${c.panel}" stroke="${c.line}"/>
  <text x="44" y="120" font-size="15" font-weight="600" fill="${c.ink}">Calendar</text>
  ${hour(146, '9:00')}${hour(208, '10:00')}${hour(270, '11:00')}
  <rect x="250" y="150" width="138" height="54" rx="6" fill="${c.quiet}"/><text x="262" y="173" font-size="14" fill="${c.soft}">Design review</text>
  <g class="a move"><rect x="98" y="212" width="144" height="54" rx="6" fill="${c.tint}"/><rect x="98" y="212" width="4" height="54" rx="2" fill="${c.voice}"/>
    <text x="112" y="234" font-size="15" font-weight="600" fill="${c.ink}">Standup</text>
    <text class="a ten" x="112" y="254" font-size="14" fill="${c.soft}">10:00</text><text class="a nine" x="112" y="254" font-size="14" fill="${c.soft}" opacity="0">9:00</text></g>

  <rect x="428" y="92" width="388" height="218" rx="10" fill="${c.panel}" stroke="${c.line}"/>
  <text x="448" y="120" font-size="15" font-weight="600" fill="${c.ink}">Team chat</text>
  <line x1="428" x2="816" y1="134" y2="134" stroke="${c.line}"/>
  <rect x="448" y="150" width="212" height="38" rx="10" fill="${c.quiet}"/><text x="462" y="174" font-size="15" fill="${c.soft}">When are we meeting?</text>
  <g class="a msg"><rect x="556" y="204" width="240" height="38" rx="10" fill="${c.tint}"/><text x="570" y="228" font-size="15" fill="${c.ink}">Standup moved to 10:00.</text></g>
  <rect x="448" y="262" width="348" height="34" rx="8" fill="none" stroke="${c.line}"/><text x="462" y="284" font-size="14" fill="${c.soft}">Message the team</text>

  <g class="a cursor"><path d="M628 270l0 20 5-4.6 3.4 7.6 3.6-1.6-3.4-7.4 6.8-.6z" fill="${c.ink}" stroke="${c.panel}" stroke-width="1.5" stroke-linejoin="round"/></g>

  ${check('c1', 28, 338, 'The event now starts at 10:00')}
  ${check('c2', 432, 338, 'The message is in the channel')}
  <g class="a done"><circle cx="34" cy="379" r="5" fill="${c.voice}"/><text x="52" y="386" font-size="20" font-weight="600" fill="${c.ink}">Done. Standup is at ten, and the team knows.</text></g>
</svg>
`;
}

// ---- Waveform: one bar per day of public contribution counts --------------
async function contributions() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not set');
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'User-Agent': 'profile-readme' },
    body: JSON.stringify({
      query: `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
        totalContributions weeks { contributionDays { date contributionCount } } } } } }`,
      variables: { login: LOGIN },
    }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) throw new Error(JSON.stringify(body.errors ?? res.status));
  const cal = body.data.user.contributionsCollection.contributionCalendar;
  return { total: cal.totalContributions, days: cal.weeks.flatMap((w) => w.contributionDays) };
}

function waveform(c, { total, days }) {
  const W = 840, left = 24, right = 24, mid = 92, maxH = 92;
  const step = (W - left - right) / days.length;
  const peak = Math.max(1, ...days.map((d) => d.contributionCount));
  const bars = days.map((d, i) => {
    const h = d.contributionCount ? 4 + (maxH - 4) * Math.sqrt(d.contributionCount / peak) : 1.5;
    const x = left + i * step;
    return `<rect class="d" style="animation-delay:${(i * 0.004).toFixed(3)}s" x="${x.toFixed(2)}" y="${(mid - h / 2).toFixed(2)}" width="${(step * 0.66).toFixed(2)}" height="${h.toFixed(2)}" rx=".7" fill="${d.contributionCount ? c.voice : c.line}"/>`;
  }).join('');
  const months = days.map((d, i) => ({ d, i })).filter(({ d, i }) => d.date.endsWith('-01') && left + i * step < W - 50)
    .map(({ d, i }) => `<text x="${(left + i * step).toFixed(1)}" y="164" font-size="13" fill="${c.soft}">${new Date(`${d.date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })}</text>`).join('');
  const label = `${total.toLocaleString('en-US')} contributions in the last year`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 174" role="img" aria-label="${label}, drawn as a waveform with one bar per day">
  <style>
    text { ${FONT} }
    @media (prefers-reduced-motion: no-preference) {
      .d { transform-box: fill-box; transform-origin: center; animation: grow .5s ease-out both; }
      @keyframes grow { from { transform: scaleY(0); } }
    }
  </style>
  <text x="24" y="24" font-size="16" font-weight="600" fill="${c.ink}">${label}<tspan font-weight="400" fill="${c.soft}">, one bar per day</tspan></text>
  ${bars}
  ${months}
</svg>
`;
}

const out = (name) => new URL(`../assets/${name}`, import.meta.url);
for (const [theme, c] of Object.entries(THEMES)) await writeFile(out(`hero-${theme}.svg`), hero(c));
if (!process.argv.includes('--hero')) {
  const data = await contributions();
  for (const [theme, c] of Object.entries(THEMES)) await writeFile(out(`waveform-${theme}.svg`), waveform(c, data));
  console.log(`${data.total} contributions over ${data.days.length} days`);
}
