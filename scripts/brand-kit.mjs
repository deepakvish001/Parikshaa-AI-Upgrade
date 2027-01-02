#!/usr/bin/env node
// Parikshaa's pictures for outside the product: the logo and favicon in every size, the profile pictures and covers of
// LinkedIn, Facebook, Instagram and YouTube, and the posts. All of it is drawn from the mark (docs/learn/mock-v7/logo), the
// brand's typeface and the product's own 3D art (docs/brand/art: docs/learn/mock-v6/tools/art.html drawn at 1200 px).
//
//   node scripts/brand-kit.mjs                 everything, into docs/brand
//   node scripts/brand-kit.mjs posts/rounds    only the files whose path holds these words
//
// A new post is one more entry in POSTS. Needs Playwright with its Chromium, or CHROME=<path of one>.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs/brand");
const only = process.argv.slice(2);

const { chromium } = (() => {
  for (const from of [import.meta.url, join(ROOT, "packages/e2e/package.json"), "/"]) {
    try {
      return createRequire(from)("playwright");
    } catch {
      // The next place it may be installed.
    }
  }
  throw new Error("Playwright was not found: npm ci, or npm i -g playwright");
})();

const b64 = (path) => readFileSync(join(ROOT, path)).toString("base64");
const svg = (name) => readFileSync(join(ROOT, `docs/learn/mock-v7/logo/parikshaa-${name}.svg`), "utf8").trim();

const P = "M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z";
const TICK = "M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z";
const BLUE = "#2F66FF";
const MINT = "#7DF0B4";
/** The mark on its blue, to the edges: a platform cuts its own corners or circle. `k` is the mark's share of the square. */
const tile = (k, rx = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${rx}" fill="${BLUE}"/><g transform="translate(${50 - 47 * k} ${50 - 49.8 * k}) scale(${k})"><path fill="#fff" d="${P}"/><path fill="${MINT}" d="${TICK}"/></g></svg>`;
const ICON = svg("app-icon");

/* ---------- logos, favicons, profile pictures: one SVG each, at exact sizes ---------- */

const squares = (dir, source, list) => list.map(([name, size]) => ({ path: `${dir}/${name}.png`, svg: source, w: size, h: size }));
const names = [
  ["parikshaa-name-on-dark", svg("naam-dark")],
  ["parikshaa-name-on-light", svg("naam")],
  ["parikshaa-name-black", svg("naam-ek-rang")],
  ["parikshaa-name-white", svg("naam-ek-rang").replaceAll("#0b0d12", "#ffffff")],
];
const marks = [
  ["parikshaa-mark", svg("mark")],
  ["parikshaa-mark-black", svg("mark-ek-rang")],
  ["parikshaa-mark-white", svg("mark-safed")],
  ["parikshaa-icon", ICON],
];
const flat = [
  ...names.flatMap(([n, s]) => [600, 2400].map((w) => ({ path: `logo/${n}-${w}.png`, svg: s, w, h: Math.round((w * 100) / 522) }))),
  ...marks.flatMap(([n, s]) => squares("logo", s, [[`${n}-512`, 512], [`${n}-2048`, 2048]])),
  ...squares("favicon", ICON, [["favicon-16", 16], ["favicon-32", 32], ["favicon-48", 48], ["android-192", 192], ["android-512", 512]]),
  // iOS and Android cut the corners themselves; a maskable icon keeps to the middle 80%.
  ...squares("favicon", tile(0.7), [["apple-touch-180", 180]]),
  ...squares("favicon", tile(0.56), [["android-maskable-512", 512]]),
  // Shown in a circle, or on LinkedIn in a square.
  ...squares("linkedin", tile(0.66), [["page-logo-400", 400]]),
  ...squares("facebook", tile(0.6), [["profile-1080", 1080]]),
  ...squares("instagram", tile(0.6), [["profile-1080", 1080]]),
  ...squares("youtube", tile(0.6), [["profile-800", 800]]),
  ...squares("youtube", ICON, [["video-watermark-150", 150]]),
];

/* ---------- covers and posts: one page, laid out for each shape ---------- */

/** The home page's own line (api learn-public-defaults.ts). */
const LINE = "Log kya kahenge?\n“Selected.”";
const SITE = "www.parikshaa.org";
/** The line above, in pictures: the first program, the learning, the prize. */
const WAY = ["first", "tree", "cp"];

/** `shape` is the layout; w × h are CSS pixels and `dsf` what they are multiplied by. */
const covers = [
  { path: "linkedin/page-cover-4200x700.png", shape: "strip", w: 1050, h: 175, dsf: 4, title: LINE, art: WAY },
  { path: "linkedin/page-cover-1128x191.png", shape: "strip", w: 1128, h: 191, dsf: 1, title: LINE, art: WAY },
  { path: "linkedin/personal-banner-1584x396.png", shape: "person", w: 1584, h: 396, dsf: 1, title: LINE, art: WAY },
  // A phone cuts both sides off, so the words keep to the middle.
  { path: "facebook/cover-1702x630.png", shape: "fb", w: 851, h: 315, dsf: 2, title: LINE, art: ["first", "cp"] },
  // A phone shows only the middle 1235 × 338, a computer a 2560 × 423 strip, a television all of it.
  { path: "youtube/banner-2560x1440.png", shape: "yt", w: 2560, h: 1440, dsf: 1, title: LINE.replaceAll("\n", " "), art: ["first", "arrays", "tree", "cp"] },
];

/** Every claim here is one the live site makes; what it calls "Coming soon" is not in a post. */
const POSTS = {
  "1-intro": { title: LINE, body: "DSA, system design, SQL, web and ML. Learn in order, then sit the round before the real one.", art: "editor", ground: "black" },
  "2-zero": { title: "Start with\na blank file.", body: "C++, Java, Python or JavaScript, from your first program.", art: ["first"], ground: "paper" },
  "3-plan": { title: "Know the next\nproblem. Always.", body: "Say your goal and your date. You get a plan, day by day.", art: ["cal30"], ground: "black" },
  "4-rounds": { title: "Sit the round\nbefore the round.", body: "Same length, same number of problems, same clock.", art: ["clock"], ground: "blue" },
  "5-subjects": { title: "The half most\npeople skip.", body: "Aptitude and core CS, with every answer explained.", art: ["math"], ground: "black" },
  "6-problems": { title: "7,900+ problems,\nin learning order.", body: "From printing one line to the contest floor.", art: ["l4"], ground: "paper" },
  "7-quiz": { title: "What does\nthis print?", body: "Say your answer in the comments.", code: true, ground: "black" },
  "8-quiz-answer": { title: "[1] first,\nthen [1, 2].", body: "Python makes the default list once, when it reads the def. Both calls add to that same list.", code: true, ground: "blue" },
};
/** Run it before changing the answer. */
const QUIZ = `def add(n, a=[]):
    a.append(n)
    return a

print(add(1))
print(add(2))`;

const SHAPES = [
  ["portrait-1080x1350", "tall", 1080, 1350],
  ["square-1080x1080", "square", 1080, 1080],
  ["story-1080x1920", "story", 1080, 1920],
  ["landscape-1200x627", "wide", 1200, 627],
  ["youtube-1280x720", "wide", 1280, 720],
];
const posts = Object.entries(POSTS).flatMap(([id, post]) => SHAPES.map(([file, shape, w, h]) => ({ path: `posts/${id}/${file}.jpg`, shape, w, h, dsf: 1, ...post })));

/** What a link to the site shows where it is shared (api public-html.ts): the web app serves this same file. */
const LINK_CARD = { path: "link-card-1200x630.jpg", shape: "wide", w: 1200, h: 630, dsf: 1, ...POSTS["1-intro"], also: "packages/web/public/share/parikshaa.jpg" };

const WORDS = [/\b(def|return|print)\b/g, "#c9a6ff"];
const coloured = (code) =>
  code
    .replace(/&/g, "&amp;")
    .replace(WORDS[0], `<b style="color:${WORDS[1]}">$1</b>`)
    .replace(/(?<![\w#])(\d+)\b/g, '<b style="color:#7df0b4">$1</b>');

const CSS = `
@font-face{font-family:IS;src:url(data:font/woff2;base64,${b64("docs/learn/mock-v7/fonts/instrument.woff2")});font-weight:400 700;font-stretch:75% 100%}
@font-face{font-family:JB;src:url(data:font/woff2;base64,${b64("docs/learn/mock-v6/fonts/jetbrains.woff2")});font-weight:100 800}
*{box-sizing:border-box;margin:0}
body{position:relative;overflow:hidden;width:100vw;height:100vh;font-family:IS;font-stretch:87%;color:var(--ink);background:var(--bg)}
.black{--bg:#000;--ink:#f6f7f9;--ink2:#cdd1d9;--name:url("data:image/svg+xml;base64,${Buffer.from(svg("naam-dark")).toString("base64")}")}
.paper{--bg:#f3f5f9;--ink:#0b0d12;--ink2:#30353f;--name:url("data:image/svg+xml;base64,${Buffer.from(svg("naam")).toString("base64")}")}
.blue{--bg:#1f57f5;--ink:#fff;--ink2:#fff;--name:url("data:image/svg+xml;base64,${Buffer.from(svg("naam-dark").replace("#2f66ff", "#ffffff").replace("#19c37d", MINT)).toString("base64")}")}
.name{position:absolute;aspect-ratio:522/100;background:var(--name) left center/contain no-repeat}
h1{position:absolute;font-stretch:77%;font-weight:600;line-height:.94;white-space:nowrap}
p{position:absolute;color:var(--ink2);line-height:1.34;font-weight:450;text-wrap:balance}
.site{position:absolute;font-weight:560;color:var(--ink);line-height:1}
canvas,pre{position:absolute}
pre{font-family:JB;font-weight:500;line-height:1.5;color:#f6f7f9;background:#0b0c0f;border:2px solid #2d313a;border-radius:22px;display:flex;align-items:center}
pre b{font-weight:500}
.art{position:absolute;display:flex;align-items:center;justify-content:center;gap:4%}.art img{min-width:0;min-height:0;flex:0 1 auto;max-width:100%;max-height:100%;object-fit:contain}
.tall .name{left:84px;top:84px;width:312px}.tall h1{left:84px;top:196px;--w:912px;--max:164px}.tall .art,.tall canvas{left:170px;top:538px;width:740px;height:524px}.tall p{left:84px;bottom:136px;width:912px;font-size:42px}.tall .site{left:84px;bottom:80px;font-size:33px}.tall pre{left:84px;right:84px;top:548px;height:480px;padding:0 56px;font-size:46px}
.square .name{left:76px;top:72px;width:270px}.square h1{left:76px;top:166px;--w:928px;--max:138px}.square .art,.square canvas{left:200px;top:448px;width:680px;height:402px}.square p{left:76px;bottom:122px;width:928px;font-size:36px}.square .site{left:76px;bottom:70px;font-size:30px}.square pre{left:76px;right:76px;top:446px;height:372px;padding:0 48px;font-size:36px}
.story .name{left:84px;top:270px;width:330px}.story h1{left:84px;top:396px;--w:912px;--max:180px}.story .art,.story canvas{left:110px;top:790px;width:860px;height:590px}.story p{left:84px;top:1430px;width:912px;font-size:46px}.story .site{left:84px;top:1572px;font-size:37px}.story pre{left:84px;right:84px;top:810px;height:540px;padding:0 56px;font-size:47px}
.wide .name{left:5.4vw;top:9.4vh;width:17.5vw}.wide h1{left:5.4vw;top:25vh;--w:47vw;--max:8.6vw}.wide .art{left:57vw;top:13vh;width:37vw;height:74vh}.wide canvas{left:54.5vw;top:10vh;width:41vw;height:80vh}.wide p{left:5.4vw;bottom:17vh;width:44vw;font-size:2.4vw}.wide .site{left:5.4vw;bottom:9.4vh;font-size:2vw}.wide pre{left:52vw;right:4.6vw;top:17vh;height:66vh;padding:0 2.8vw;font-size:2.35vw;border-radius:16px}
.strip .name,.strip .site,.person .site,.fb .site,.yt .site{display:none}
.strip h1{left:24vw;top:50%;transform:translateY(-50%);--w:27.5vw;--max:5.6vw}.strip .art{left:54vw;top:11%;width:43vw;height:78%;justify-content:space-around}
.person .name{left:30vw;top:14%;width:17vw}.person h1{left:30vw;top:37%;--w:30vw;--max:6.4vw}.person .art{left:62.5vw;top:20%;width:34.5vw;height:60%;justify-content:space-between}
.fb .name{left:38vw;top:15%;width:24vw}.fb h1{left:20vw;right:20vw;top:37%;text-align:center;--w:60vw;--max:9.4vw}.fb .art{left:1.5vw;right:1.5vw;top:28%;height:44%;justify-content:space-between}.fb .art img{max-width:14.5vw}
.yt .name{left:1075px;top:566px;width:410px}.yt h1{left:662px;right:662px;top:692px;text-align:center;--w:1215px;--max:150px}.yt .art{left:60px;right:60px;top:580px;height:280px;justify-content:space-between;gap:0}.yt .art img{width:250px;height:250px}.yt .art img:nth-child(2){margin-right:1290px}
`;

const webp = (name) => `<img alt="" src="data:image/webp;base64,${b64(`docs/brand/art/${name}.webp`)}">`;
const middle = (c) => (c.code ? `<pre><code>${coloured(QUIZ)}</code></pre>` : c.art === "editor" ? "<canvas></canvas>" : `<div class="art">${c.art.map(webp).join("")}</div>`);
const page = (c) =>
  `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${c.shape} ${c.ground ?? "black"}"><div class="name"></div><h1>${c.title.replaceAll("\n", "<br>")}</h1>${c.body ? `<p>${c.body}</p>` : ""}${middle(c)}<div class="site">${SITE}</div></body>`;

/** Runs in the page: the title as large as its box lets it be, and the code editor in dots, as the home page has it. */
const draw = async (dsf) => {
  await Promise.all([document.fonts.load("600 40px IS"), document.fonts.load("800 40px JB"), ...[...document.images].map((i) => i.decode())]);
  const h1 = document.querySelector("h1");
  const ruler = h1.appendChild(document.createElement("i"));
  const px = (v) => ((ruler.style.cssText = `position:absolute;width:var(${v})`), ruler.offsetWidth);
  const [room, max] = [px("--w"), px("--max")];
  ruler.remove();
  const range = document.createRange();
  range.selectNodeContents(h1);
  h1.style.fontSize = "100px";
  const wide = Math.max(...[...range.getClientRects()].map((b) => b.width));
  h1.style.fontSize = `${Math.min(max, (room / wide) * 100)}px`;

  const canvas = document.querySelector("canvas");
  if (canvas === null) return;
  const W = (canvas.width = canvas.clientWidth * dsf);
  const H = (canvas.height = canvas.clientHeight * dsf);
  const src = document.createElement("canvas");
  src.width = 900;
  src.height = 680;
  const s = src.getContext("2d", { willReadFrequently: true });
  s.setTransform(1, -0.02, 0.05, 1, 4, 22);
  s.lineWidth = 12;
  s.strokeStyle = "#6ea0ff";
  s.beginPath();
  s.roundRect(14, 14, 840, 610, 44);
  s.moveTo(14, 124);
  s.lineTo(854, 124);
  s.stroke();
  ["#ff7a6b", "#ffcf3f", "#35d680"].forEach((c, i) => {
    s.fillStyle = c;
    s.beginPath();
    s.arc(80 + i * 68, 69, 23, 0, 7);
    s.fill();
  });
  s.font = "800 78px JB";
  const say = (x, y, parts) => parts.forEach(([t, c]) => ((s.fillStyle = c), s.fillText(t, x, y), (x += s.measureText(t).width)));
  say(60, 228, [["int ", "#c4a6ff"], ["main", "#86c0ff"], ["() {", "#ffffff"]]);
  say(130, 336, [["cout ", "#4deaf2"], ["<< ", "#ffffff"], ['"Hi!"', "#55f0b0"], [";", "#ffffff"]]);
  say(130, 444, [["return ", "#c4a6ff"], ["0", "#ffe45c"], [";", "#ffffff"]]);
  say(60, 552, [["}", "#ffffff"]]);
  s.fillStyle = "#55f0b0";
  s.fillRect(136, 490, 44, 78);

  // The same dots each time, from one seed.
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const data = s.getImageData(0, 0, src.width, src.height).data;
  const k = Math.min(W / src.width, H / src.height);
  const [ox, oy] = [(W - src.width * k) / 2, (H - src.height * k) / 2];
  const step = 3.6;
  const g = canvas.getContext("2d");
  for (let y = 0; y < src.height; y += step)
    for (let x = 0; x < src.width; x += step) {
      const [u, v] = [x + rnd() * step, y + rnd() * step];
      const i = (Math.min(src.height - 1, v | 0) * src.width + Math.min(src.width - 1, u | 0)) * 4;
      if (data[i + 3] < 200) continue;
      g.fillStyle = `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`;
      g.beginPath();
      g.arc(ox + u * k, oy + v * k, step * k * (0.34 + rnd() ** 2 * 0.34), 0, 7);
      g.fill();
    }
};

/** An .ico that holds PNGs, as every browser since IE 11 reads. */
const ico = (images) => {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(size, o);
    head.writeUInt8(size, o + 1);
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(data.length, o + 8);
    head.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((m) => m.data)]);
};

const save = (path, data, root = OUT) => {
  const to = join(root, path);
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, data);
};
const wanted = ({ path }) => only.length === 0 || only.some((o) => path.includes(o));

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
try {
  const icons = [];
  const plain = await browser.newPage();
  for (const f of flat.filter(wanted)) {
    await plain.setViewportSize({ width: f.w, height: f.h });
    await plain.setContent(`<style>*{margin:0}svg{display:block;width:${f.w}px;height:${f.h}px}</style>${f.svg}`);
    const data = await plain.screenshot({ omitBackground: true });
    save(f.path, data);
    if (/favicon-\d+/.test(f.path)) icons.push({ size: f.w, data });
  }
  if (icons.length === 3) save("favicon/favicon.ico", ico(icons));
  if (only.length === 0) {
    save("favicon/favicon.svg", `${ICON}\n`);
    for (const [n, s] of [...names, ...marks]) save(`logo/${n}.svg`, `${s}\n`);
  }
  const jobs = [...covers, LINK_CARD, ...posts].filter(wanted);
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let c = jobs.shift(); c !== undefined; c = jobs.shift()) {
        const p = await browser.newPage({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: c.dsf });
        await p.setContent(page(c));
        await p.evaluate(draw, c.dsf);
        const data = await p.screenshot(c.path.endsWith(".jpg") ? { type: "jpeg", quality: 92 } : {});
        save(c.path, data);
        if (c.also !== undefined) save(c.also, data, ROOT);
        await p.close();
      }
    }),
  );
} finally {
  await browser.close();
}
