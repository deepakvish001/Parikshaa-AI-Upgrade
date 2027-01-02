/**
 * The dots of the home page, its foot and signing in (docs/learn/mock-v7, looks.js; DESIGN-SYSTEM §0): 6,453 of them (the
 * problems of the main course on the day it was drawn), which take one shape after another: an editor with a first program, a tree
 * walked from root to leaf, a trophy, the mark; and at the foot the name. WebGL and nothing else.
 *
 * A module of the site's own, at one address for the server's pages (home.js) and for Learn (learn/dots.tsx). It is an
 * ornament: without WebGL it says so (`start` gives null) and the page stands without it; for someone who asked for less
 * motion it draws one still shape and moves only when they press play.
 */
export const N = 6453;
export const SHAPES = {
  code: ["Write the first line", "A short lesson, then problems on it."],
  tree: ["Learn DSA in order", "One idea at a time."],
  cup: ["Reach the final round", "The offer, and the ICPC World Finals."],
  tick: ["See it Accepted", "The best word on the screen."],
};

const MARK_P = "M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z";
const MARK_T = "M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z";
/** The name in Instrument Sans, as docs/learn/mock-v7/logo/parikshaa-naam.svg; 1,000 units to the em. */
const NAME = "M52 0V-720H323.4Q397.7 -720 451.3 -692.4Q504.8 -664.7 534 -614.7Q563.3 -564.7 563.3 -496.7Q563.3 -429.1 534 -378.7Q504.7 -328.3 451.1 -300.5Q397.5 -272.7 323.4 -272.7H164.8V-384.3H317.7Q366.6 -384.3 392.8 -413.6Q419.1 -442.9 419.1 -496.7Q419.1 -550.5 392.9 -579.5Q366.7 -608.5 317.7 -608.5H196.2V0ZM903.3 0Q897 -20.1 894.6 -43.6Q892.1 -67 892.1 -96.3H888V-350.8Q888 -384.5 871.6 -401.2Q855.2 -418 822.1 -418Q789.9 -418 771.5 -403Q753.1 -388 749.1 -359.1H619.5Q625.1 -429.1 679.9 -474.6Q734.6 -520 829 -520Q924.7 -520 975.3 -474.2Q1025.9 -428.5 1025.9 -343.4V-96.3Q1025.9 -73.1 1029 -49.3Q1032 -25.5 1039.4 0ZM748.7 10Q684.9 10 645.7 -27Q606.5 -64.1 606.5 -126.8Q606.5 -191 647.6 -231.4Q688.6 -271.8 770.5 -292.7L915 -334.1V-242.4L816.2 -217.7Q778.9 -206.9 761.6 -189.1Q744.4 -171.3 744.4 -144.2Q744.4 -119.2 760 -106.1Q775.6 -93.1 801.8 -93.1Q838.1 -93.1 863 -113.1Q888 -133.2 888 -161.2L900 -91.3Q880.8 -40.3 842.3 -15.1Q803.8 10 748.7 10ZM1116.7 0V-510H1253.1V-387.7H1257V0ZM1257 -277.1 1242.8 -385.1Q1259.3 -453.8 1295.3 -486.9Q1331.3 -520 1384 -520Q1399.9 -520 1408.9 -516.4V-382.1Q1404.7 -383.6 1397 -384.1Q1389.2 -384.6 1377.6 -384.6Q1318 -384.6 1287.5 -360.2Q1257 -335.8 1257 -277.1ZM1462.7 0V-510H1603V0ZM1458.3 -579.5V-730.9H1607.3V-579.5ZM1698.7 0V-720.8H1839V0ZM1989.4 0 1814.6 -265 1983.7 -510H2139.5L1938.6 -242.1L1943.4 -289L2149.5 0ZM2375.2 10Q2278.8 10 2222.4 -34.5Q2166 -79 2160.8 -158.8H2281.6Q2285.9 -123.7 2310.3 -105.6Q2334.7 -87.5 2376.5 -87.5Q2412.4 -87.5 2430.3 -100Q2448.1 -112.5 2448.1 -135.9Q2448.1 -154.9 2436.6 -167.1Q2425.1 -179.3 2391.8 -191.6L2319.4 -216.5Q2249.8 -238 2215.9 -275.3Q2182 -312.7 2182 -369Q2182 -438.3 2231.8 -479.2Q2281.7 -520 2367.8 -520Q2455.6 -520 2507.1 -479.6Q2558.6 -439.2 2563.8 -367.2H2442.9Q2439.6 -395.5 2420.6 -409Q2401.7 -422.5 2368.3 -422.5Q2337.5 -422.5 2321.2 -411.3Q2304.8 -400.2 2304.8 -379.5Q2304.8 -361.9 2318.5 -349.5Q2332.1 -337.2 2365.1 -325.9L2445.9 -298.3Q2506.4 -279.6 2538.6 -238.3Q2570.9 -196.9 2570.9 -142.2Q2570.9 -71.2 2519.6 -30.6Q2468.2 10 2375.2 10ZM2627.7 0V-720H2768V0ZM2935.4 0V-335.4Q2935.4 -371.9 2917.8 -389.7Q2900.2 -407.4 2866.6 -407.4Q2837.2 -407.4 2814.8 -393.5Q2792.3 -379.6 2780.2 -355.8Q2768 -332 2768 -300.5L2753.2 -403.1Q2776.1 -457.7 2819.6 -488.8Q2863.1 -520 2925.9 -520Q2997.5 -520 3036.6 -478.2Q3075.7 -436.4 3075.7 -364.5V0ZM3443.3 0Q3437 -20.1 3434.6 -43.6Q3432.1 -67 3432.1 -96.3H3428V-350.8Q3428 -384.5 3411.6 -401.2Q3395.2 -418 3362.1 -418Q3329.9 -418 3311.5 -403Q3293.1 -388 3289.1 -359.1H3159.5Q3165.1 -429.1 3219.9 -474.6Q3274.6 -520 3369 -520Q3464.7 -520 3515.3 -474.2Q3565.9 -428.5 3565.9 -343.4V-96.3Q3565.9 -73.1 3569 -49.3Q3572 -25.5 3579.4 0ZM3288.7 10Q3224.9 10 3185.7 -27Q3146.5 -64.1 3146.5 -126.8Q3146.5 -191 3187.6 -231.4Q3228.6 -271.8 3310.5 -292.7L3455 -334.1V-242.4L3356.2 -217.7Q3318.9 -206.9 3301.6 -189.1Q3284.4 -171.3 3284.4 -144.2Q3284.4 -119.2 3300 -106.1Q3315.6 -93.1 3341.8 -93.1Q3378.1 -93.1 3403 -113.1Q3428 -133.2 3428 -161.2L3440 -91.3Q3420.8 -40.3 3382.3 -15.1Q3343.8 10 3288.7 10ZM3934.3 0Q3928 -20.1 3925.6 -43.6Q3923.1 -67 3923.1 -96.3H3919V-350.8Q3919 -384.5 3902.6 -401.2Q3886.2 -418 3853.1 -418Q3820.9 -418 3802.5 -403Q3784.1 -388 3780.1 -359.1H3650.5Q3656.1 -429.1 3710.9 -474.6Q3765.6 -520 3860 -520Q3955.7 -520 4006.3 -474.2Q4056.9 -428.5 4056.9 -343.4V-96.3Q4056.9 -73.1 4060 -49.3Q4063 -25.5 4070.4 0ZM3779.7 10Q3715.9 10 3676.7 -27Q3637.5 -64.1 3637.5 -126.8Q3637.5 -191 3678.6 -231.4Q3719.6 -271.8 3801.5 -292.7L3946 -334.1V-242.4L3847.2 -217.7Q3809.9 -206.9 3792.6 -189.1Q3775.4 -171.3 3775.4 -144.2Q3775.4 -119.2 3791 -106.1Q3806.6 -93.1 3832.8 -93.1Q3869.1 -93.1 3894 -113.1Q3919 -133.2 3919 -161.2L3931 -91.3Q3911.8 -40.3 3873.3 -15.1Q3834.8 10 3779.7 10Z";

// ---- colours: bright on black, deeper on paper --------------------------------------------------------------------
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const PALETTES = [
  ["#4f8bff", "#8f6bff", "#22c8f0", "#ffc02e", "#ff7a4d", "#ff5fa2", "#7d8cff", "#c56bff", "#2ddc84"],
  ["#1d4fe0", "#6a2be8", "#0077c8", "#e08600", "#e8480f", "#e01a78", "#4038d8", "#a51ad0", "#00935a"],
].map((p) => p.map(rgb));
const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
const palette = (light) => PALETTES[light ? 1 : 0];
/** What a lit side goes towards. */
const shine = (light) => (light ? [0.04, 0.07, 0.24] : [1, 1, 1]);
function rainbow(t, light) {
  const run = [0, 2, 8, 3, 4, 5, 1].map((i) => palette(light)[i]);
  const at = Math.max(0, Math.min(0.999, t)) * (run.length - 1);
  return mix(run[Math.floor(at)], run[Math.floor(at) + 1], at % 1);
}
/** The same dots every time: a small generator with a fixed start. */
let seed = 9;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---- shapes: each a list of N dots, [x, y, z, red, green, blue], within -1 to 1 -------------------------------------
/** The dots a drawing leaves: [x, y, r, g, b] of every pixel that is not empty. */
function pixels(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const x = canvas.getContext("2d", { willReadFrequently: true });
  draw(x);
  const d = x.getImageData(0, 0, w, h).data;
  const out = [];
  for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 120) out.push([i % w, Math.floor(i / w), d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255]);
  return out;
}
function ball(n, x, y, z, radius, colour, out, light) {
  for (let i = 0; i < n; i++) {
    const v = 1 - (2 * (i + 0.5)) / n;
    const q = Math.sqrt(1 - v * v);
    const a = i * 2.399963;
    out.push([x + Math.cos(a) * q * radius, y + v * radius, z + Math.sin(a) * q * radius, ...mix(colour, shine(light), Math.max(0, v) * 0.45)]);
  }
}
function rod(n, a, b, width, colour, out) {
  for (let i = 0; i < n; i++) {
    const t = (i + rand()) / n;
    const k = rand() * 6.283;
    out.push([a[0] + (b[0] - a[0]) * t + Math.cos(k) * width, a[1] + (b[1] - a[1]) * t + Math.sin(k) * width, a[2] + (b[2] - a[2]) * t + Math.sin(k) * width, ...colour]);
  }
}
function exactly(dots, n) {
  const m = dots.length;
  for (let i = m; i < n; i++) dots.push(dots[Math.floor(rand() * m)].slice());
  return dots.slice(0, n);
}
/** Smaller and a little higher, so the words under the shape have room. */
const settle = (dots, k, y) => dots.map((p) => [p[0] * k, p[1] * k + y, p[2] * k, p[3], p[4], p[5]]);

const DRAW = {
  /** An editor with a first program in it. */
  code(light) {
    const c = palette(light);
    const W = 1000;
    const H = 720;
    const ink = light ? "#0b1233" : "#ffffff";
    const css = (v) => `rgb(${v.map((x) => Math.floor(x * 255)).join()})`;
    const lines = [
      [["int", 1], [" main", 0], ["() {", -1]],
      [["  cout", 2], [" << ", -1], ['"Hi!"', 8], [";", -1]],
      [["  return", 1], [" 0", 3], [";", -1]],
      [["}", -1]],
    ];
    const text = pixels(W, H, (x) => {
      x.font = '700 84px "JetBrains Mono", monospace';
      x.textBaseline = "middle";
      const u = x.measureText("0").width;
      lines.forEach((line, i) => {
        let k = 0;
        for (const [words, tone] of line) {
          x.fillStyle = tone < 0 ? ink : css(c[tone]);
          for (const letter of words) x.fillText(letter, 92 + k++ * u, 238 + i * 122);
        }
      });
      x.fillStyle = css(c[8]);
      x.fillRect(92 + u * 1.5, 562, u * 0.8, 88);
    });
    const frame = pixels(W, H, (x) => {
      x.strokeStyle = css(c[0]);
      x.lineWidth = 13;
      x.beginPath();
      x.roundRect(10, 10, W - 20, H - 20, 44);
      x.stroke();
      x.beginPath();
      x.moveTo(10, 128);
      x.lineTo(W - 10, 128);
      x.stroke();
    });
    const buttons = pixels(W, H, (x) => {
      for (const [colour, at] of [["#ff5a52", 78], ["#ffb82e", 146], ["#27c840", 214]]) {
        x.fillStyle = colour;
        x.beginPath();
        x.arc(at, 70, 21, 0, 7);
        x.fill();
      }
    });
    const out = [];
    const put = (from, n, z) => {
      const step = from.length / n;
      for (let i = 0; i < n; i++) {
        const p = from[Math.floor((i + rand()) * step)];
        out.push([((p[0] / W) * 2 - 1) * 0.99, (-(p[1] - H / 2) / W) * 1.98, z + (rand() - 0.5) * 0.02, p[2], p[3], p[4]]);
      }
    };
    put(buttons, 330, 0.05);
    put(frame, 1750, 0);
    put(text, N - 2080, 0.09);
    return out;
  },
  /** A tree, one path of it lit from the root to a leaf. */
  tree(light) {
    const c = palette(light);
    const out = [];
    const deep = 4;
    const at = (l, i) => [((i + 0.5) / 2 ** l) * 1.96 - 0.98, 0.8 - l * 0.54, l === 0 ? 0 : (i % 2 === 1 ? 0.16 : -0.16) * [1, 1, 0.9, 0.7][l]];
    const radius = [0.2, 0.165, 0.125, 0.083];
    const colours = [c[0], c[1], c[5], c[3]];
    const way = [0, 1, 2, 5];
    for (let l = 1; l < deep; l++)
      for (let i = 0; i < 2 ** l; i++) {
        const on = way[l] === i && way[l - 1] === i >> 1;
        rod(on ? 230 : [0, 170, 110, 70][l], at(l - 1, i >> 1), at(l, i), on ? 0.017 : 0.007, on ? c[8] : mix(colours[l], shine(!light), 0.35), out);
      }
    const left = N - out.length;
    const total = radius.reduce((t, q, l) => t + q * q * 2 ** l, 0);
    for (let l = 0; l < deep; l++) for (let i = 0; i < 2 ** l; i++) ball(Math.round((left * radius[l] ** 2) / total), ...at(l, i), radius[l], way[l] === i ? c[8] : colours[l], out, light);
    return settle(exactly(out, N), 0.87, 0.1);
  },
  /** The final round's trophy. */
  cup(light) {
    const gold = (light ? ["#ffb400", "#e07a00", "#8a4300"] : ["#ffe48a", "#ffb92e", "#d9780f"]).map(rgb);
    const c = palette(light);
    const out = [];
    const bowl = [[0, -0.2], [0.12, -0.18], [0.33, -0.05], [0.47, 0.2], [0.53, 0.5], [0.55, 0.82], [0.6, 0.86], [0.6, 0.9], [0.55, 0.92]];
    const stem = [[0.11, -0.2], [0.075, -0.32], [0.075, -0.44], [0.13, -0.5], [0.24, -0.53]];
    const foot = [[0.36, -0.56], [0.36, -0.7], [0.46, -0.72], [0.46, -0.92]];
    /** An outline turned about the middle. */
    const lathe = (line, n, colour) => {
      const parts = line.slice(1).map((b, i) => Math.hypot(b[0] - line[i][0], b[1] - line[i][1]) * (b[0] + line[i][0] + 0.05));
      const total = parts.reduce((a, b) => a + b, 0);
      parts.forEach((share, i) => {
        const k = Math.round((n * share) / total);
        for (let j = 0; j < k; j++) {
          const t = rand();
          const a = rand() * 6.2832;
          const r = line[i][0] + (line[i + 1][0] - line[i][0]) * t;
          const y = line[i][1] + (line[i + 1][1] - line[i][1]) * t;
          out.push([Math.cos(a) * r, y, Math.sin(a) * r, ...colour(y, a)]);
        }
      });
    };
    lathe(bowl, 3050, (_, a) => {
      const s = 0.5 + 0.5 * Math.cos(a - 0.9);
      return s > 0.86 ? mix(gold[0], [1, 1, 1], 0.5) : mix(gold[1], gold[s > 0.4 ? 0 : 2], Math.abs(s - 0.4) * 0.9);
    });
    for (let i = 0; i < 420; i++) {
      const a = rand() * 6.2832;
      const k = (rand() - 0.5) * 0.03;
      out.push([Math.cos(a) * (0.6 + k), 0.88 + (rand() - 0.5) * 0.05, Math.sin(a) * (0.6 + k), ...gold[0]]);
    }
    lathe(stem, 420, () => gold[1]);
    lathe(foot, 1050, (y) => (y < -0.71 ? c[0] : c[6]));
    for (const side of [-1, 1])
      for (let i = 0; i < 430; i++) {
        const t = rand() * 3.6 - 1.75;
        const k = rand() * 6.2832;
        const r = 0.29 + Math.cos(k) * 0.035;
        out.push([side * (0.56 + Math.cos(t) * r * 0.95), 0.43 + Math.sin(t) * r, Math.sin(k) * 0.035, ...mix(gold[1], gold[0], rand())]);
      }
    const star = Array.from({ length: 10 }, (_, i) => {
      const a = Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 1 ? 0.085 : 0.2;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const face = pixels(200, 200, (x) => {
      x.beginPath();
      for (const [a, b] of star) x.lineTo(100 + a * 480, 100 - b * 480);
      x.fill();
    });
    for (let i = N - out.length; i > 0; i--) {
      const p = face[Math.floor(rand() * face.length)];
      const x = (p[0] - 100) / 480;
      const y = -(p[1] - 100) / 480 + 0.44;
      const r = 0.515 + (y - 0.2) * 0.1;
      out.push([x, y, Math.sqrt(Math.max(0, r * r - x * x)) * 1.03, ...(light ? c[0] : [1, 1, 1])]);
    }
    return settle(exactly(out, N), 0.9, 0.11);
  },
  /** The mark: a P whose foot is a tick. */
  tick(light) {
    const face = pixels(400, 400, (x) => {
      x.setTransform(4, 0, 0, 4, 4, 0);
      x.fillStyle = light ? "#1d4fe0" : "#3f78ff";
      x.fill(new Path2D(MARK_P));
      x.fillStyle = light ? "#00a062" : "#25dd86";
      x.fill(new Path2D(MARK_T));
    });
    return Array.from({ length: N }, () => {
      const p = face[Math.floor(rand() * face.length)];
      return [((p[0] - 190) / 200) * 0.98, (-(p[1] - 200) / 200) * 0.98, (rand() - 0.5) * 0.2, p[2], p[3], p[4]];
    });
  },
  /** The name, for the foot. */
  name(light) {
    const face = pixels(1000, 240, (x) => {
      const k = 0.1018 * 2.36;
      x.setTransform(k, 0, 0, k, 6, 190);
      x.fill(new Path2D(NAME));
    });
    let from = Infinity;
    let to = 0;
    for (const p of face) {
      from = Math.min(from, p[0]);
      to = Math.max(to, p[0]);
    }
    return Array.from({ length: N }, () => {
      const p = face[Math.floor(rand() * face.length)];
      const t = (p[0] - from) / (to - from);
      return [t * 2 - 1, (-(p[1] - 118) / (to - from)) * 2, (rand() - 0.5) * 0.03, ...rainbow(t, light)];
    });
  },
};

const made = new Map();
/** A shape's places and colours, worked out once for each theme. */
function shape(name, light) {
  seed = 9; // the same dots however often, and in whatever order, shapes are drawn
  const key = `${name}|${light}`;
  let kept = made.get(key);
  if (kept === undefined) {
    const at = new Float32Array(N * 3);
    const colour = new Float32Array(N * 3);
    DRAW[name](light).forEach((v, i) => {
      at.set(v.slice(0, 3), i * 3);
      colour.set(v.slice(3), i * 3);
    });
    kept = { at, colour };
    made.set(key, kept);
  }
  return kept;
}

// ---- drawing --------------------------------------------------------------------------------------------------------
const VERTEX = `attribute vec3 a,b,ca,cb;attribute vec2 r;uniform float m,T,D,Q,G;uniform vec2 S,C,M,A;varying vec3 c;varying float o;
void main(){float k=smoothstep(r.x*.5,r.x*.5+.5,m);k=k*k*(3.-2.*k);vec3 p=mix(a,b,k);float s=sin(k*3.14159);
p+=s*vec3(sin(r.y*50.+T),cos(r.x*44.-T),sin(r.y*31.+r.x*20.))*.42;p+=.007*vec3(sin(T*1.3+r.y*60.),cos(T*1.1+r.x*60.),0.);
float y=mix(A.x,A.y,k),n=sin(y),q=cos(y);p.xz=vec2(p.x*q+p.z*n,p.z*q-p.x*n);float t=.2;p.yz=vec2(p.y*cos(t)-p.z*sin(t),p.y*sin(t)+p.z*cos(t));
float w=3.4/(3.4-p.z);vec2 x=C+vec2(p.x,-p.y)*Q*w;vec2 d=x-M;float f=exp(-dot(d,d)/(Q*Q*.05));x+=normalize(d+.001)*f*Q*.16;
gl_Position=vec4(x/S*2.-1.,0.,1.);gl_Position.y*=-1.;gl_PointSize=D*(2.5+r.y*3.1)*G*w*max(.6,Q/360.);c=mix(ca,cb,k);o=clamp(.5+.6*(p.z*.6+.5),.3,1.);}`;
const FRAGMENT = `precision mediump float;varying vec3 c;varying float o;uniform float L;
void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,.34,d);gl_FragColor=vec4(c,L>.5?a*min(1.,o*1.25):a*o);}`;

/** How far each shape turns from side to side. */
const TURN = { code: 0.26, tree: 0.55, cup: 0.5, tick: 0.34, name: 0 };
const AWAY = [-9000, -9000];

class Dots {
  constructor(canvas, { shapes, place, light, onShape }) {
    const g = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false });
    if (g === null) throw new Error("no WebGL");
    Object.assign(this, { canvas, g, shapes, place, light, onShape });
    this.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.playing = !this.still;
    this.seen = true;
    this.time = this.still ? 40 : 0;
    this.pointer = AWAY;
    this.now = 0;
    this.was = 0;
    this.moved = 1;
    this.held = 0;
    this.angle = 0.4;
    this.frame = 0;
    const program = g.createProgram();
    for (const [kind, source] of [[g.VERTEX_SHADER, VERTEX], [g.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = g.createShader(kind);
      g.shaderSource(shader, source);
      g.compileShader(shader);
      if (!g.getShaderParameter(shader, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(shader) ?? "shader");
      g.attachShader(program, shader);
    }
    g.linkProgram(program);
    g.useProgram(program);
    this.uniform = Object.fromEntries([..."mTDQGSCMAL"].map((k) => [k, g.getUniformLocation(program, k)]));
    this.attribute = Object.fromEntries(["a", "b", "ca", "cb", "r"].map((k) => [k, { at: g.getAttribLocation(program, k), buffer: g.createBuffer() }]));
    this.fill("r", Float32Array.from({ length: N * 2 }, rand), 2);
    const box = canvas.parentElement;
    this.move = (event) => {
      const at = canvas.getBoundingClientRect();
      this.pointer = [event.clientX - at.x, event.clientY - at.y];
      if (!this.playing) this.paint();
    };
    this.leave = () => {
      this.pointer = AWAY;
      if (!this.playing) this.paint();
    };
    box.addEventListener("pointermove", this.move);
    box.addEventListener("pointerleave", this.leave);
    this.sized = new ResizeObserver(() => {
      this.size();
      this.paint();
    });
    this.watched = new IntersectionObserver((entries) => {
      this.seen = entries[entries.length - 1].isIntersecting;
      if (this.seen) this.run();
    });
    this.size();
    this.show(0, true);
    this.sized.observe(canvas);
    this.watched.observe(canvas);
    this.paint();
    this.run();
    // The first shape has words in it: drawn again once their typeface is here.
    if (shapes.includes("code"))
      document.fonts.load('700 84px "JetBrains Mono"').then(() => {
        if (this.gone) return;
        for (const key of [...made.keys()]) if (key.startsWith("code|") && !made.get(key).set) made.delete(key);
        const again = shape("code", this.light);
        again.set = true;
        if (this.shapes[this.now] === "code") this.dress();
        if (!this.playing) this.paint();
      }, () => undefined);
  }

  fill(name, data, width = 3) {
    const { g } = this;
    const { at, buffer } = this.attribute[name];
    g.bindBuffer(g.ARRAY_BUFFER, buffer);
    g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW);
    g.enableVertexAttribArray(at);
    g.vertexAttribPointer(at, width, g.FLOAT, false, 0, 0);
  }

  /** The dots' places and colours for the shape they leave and the one they go to. */
  dress(from) {
    const to = shape(this.shapes[this.now], this.light);
    const left = shape(this.shapes[this.was], this.light);
    if (from !== undefined) this.fill("a", from);
    this.fill("ca", left.colour);
    this.fill("b", to.at);
    this.fill("cb", to.colour);
  }

  show(i, first = false) {
    this.was = first ? i : this.now;
    this.now = i;
    this.held = 0;
    this.moved = this.playing ? 0 : 1;
    // On opening they come in from all over.
    this.dress(first && this.playing ? Float32Array.from({ length: N * 3 }, () => (rand() - 0.5) * 5) : shape(this.shapes[this.was], this.light).at);
    this.onShape?.(this.shapes[i], i);
    if (!this.playing) this.paint();
  }

  size() {
    const d = Math.min(2, devicePixelRatio || 1);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.scale = d;
    this.canvas.width = Math.max(1, Math.round(this.width * d));
    this.canvas.height = Math.max(1, Math.round(this.height * d));
  }

  run() {
    if (this.frame !== 0 || !this.playing || !this.seen || this.gone) return;
    let last = performance.now();
    const next = (now) => {
      this.frame = 0;
      if (!this.playing || !this.seen || this.gone) return;
      if (!document.hidden) {
        this.step(Math.min(0.05, (now - last) / 1000));
        this.paint();
      }
      last = now;
      this.frame = requestAnimationFrame(next);
    };
    this.frame = requestAnimationFrame(next);
  }

  step(seconds) {
    this.time += seconds;
    this.angle += seconds * 0.32;
    if (this.moved < 1) this.moved = Math.min(1, this.moved + seconds / 2.1);
    else if (this.shapes.length > 1 && (this.held += seconds) > 4.2) this.show((this.now + 1) % this.shapes.length);
  }

  paint() {
    const { g, uniform: u, width: W, height: H, light } = this;
    if (W === 0 || this.gone || g.isContextLost()) return;
    g.viewport(0, 0, this.canvas.width, this.canvas.height);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);
    g.blendFuncSeparate(g.SRC_ALPHA, light ? g.ONE_MINUS_SRC_ALPHA : g.ONE, g.ONE, g.ONE_MINUS_SRC_ALPHA);
    // Where the shape stands: beside the words on a wide page, under them on a narrow one, over them where they stand below.
    const [cx, cy, size] =
      this.place === "name" ? [W / 2, H * 0.5, W * 0.455]
      : this.place === "beside" && W > 1000 ? [W * 0.74, H * 0.455, Math.min(W * 0.235, H * 0.385)]
      : this.place === "beside" ? [W / 2, H * 0.4, Math.min(W * 0.43, H * 0.34)]
      : this.place === "panel" ? [W / 2, H * 0.55, Math.min(W * 0.43, H * 0.3)]
      : [W / 2, H * 0.5, Math.min(W * 0.43, H * 0.42)];
    const turn = (i) => Math.sin(this.angle * 0.9) * TURN[this.shapes[i]];
    g.uniform1f(u.m, this.moved);
    g.uniform1f(u.T, this.time);
    g.uniform1f(u.D, this.scale);
    g.uniform1f(u.Q, size);
    g.uniform1f(u.L, light ? 1 : 0);
    g.uniform1f(u.G, light ? 1.22 : 1);
    g.uniform2f(u.S, W, H);
    g.uniform2f(u.C, cx, cy);
    g.uniform2f(u.M, ...this.pointer);
    g.uniform2f(u.A, turn(this.was), turn(this.now));
    g.drawArrays(g.POINTS, 0, N);
  }

  // ---- what a page does with it ----
  play(on) {
    this.playing = on;
    if (on) this.run();
  }
  pick(i) {
    if (i === this.now) return;
    this.show(i);
    // One that was asked for stays a little longer.
    this.held = -5;
  }
  theme(light) {
    if (light === this.light) return;
    this.light = light;
    this.dress(this.moved < 1 ? undefined : shape(this.shapes[this.was], light).at);
    if (!this.playing) this.paint();
  }
  stop() {
    this.gone = true;
    cancelAnimationFrame(this.frame);
    this.sized.disconnect();
    this.watched.disconnect();
    this.canvas.parentElement?.removeEventListener("pointermove", this.move);
    this.canvas.parentElement?.removeEventListener("pointerleave", this.leave);
    this.g.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

/**
 * Draw on a canvas; null where the browser cannot. `shapes`: names from SHAPES, or `["name"]`. `place`: "beside" the
 * words of the home page, in the "panel" beside a form, the "name" at the foot, or in the "middle" of its box.
 */
export function start(canvas, { shapes, place = "middle", light = false, onShape }) {
  try {
    return new Dots(canvas, { shapes, place, light, onShape });
  } catch {
    return null;
  }
}
