/* SEITO-RYU MUSUBI V1.5.3 — THE LIVING MANUSCRIPT
   46-second ink-wash narrative. Standalone web component.
   Existing orbital geometry; procedural washi/pigment renderer.
   Gold reserved for axis, generative nucleus, fruition and Seito.
   Ai / fire rendered in vermilion rather than brown-gold.

   V1.5.3 changes:
   - Restores "Created potential energy."
   - Replaces "Harmony arises through participation."
     with "The relationship becomes harmonious."
   - Makes explicit that the golden particles are
     the Mi musubis.
   - Adds visible gold 実 particles that divide
     into two streams and feed 実結び / 実産び.
*/

const TAU = Math.PI * 2;
const CORE_DURATION = 46;

const STYLE = {
  speed: 8,
  radiation: 0.13,
  trails: 1,
  sphereFinalRadius: 2.75
};

const INK = {
  sumi: "#292722",
  indigo: "#52636e",
  gold: "#b89a57",
  shu: "#b02a20",
  white: "#fff9eb"
};

const BRUSH = '"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
const SERIF = '"Bodoni 72",Baskerville,"Iowan Old Style","Times New Roman",serif';

const clamp = v => Math.max(0, Math.min(1, v));

const smooth = v => {
  const u = clamp(v);
  return u * u * (3 - 2 * u);
};

const lerp = (a, b, t) => a + (b - a) * t;

const random = i => {
  const n = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const progress = (s, a, b) => smooth((s - a) / (b - a));

const pulse = (s, a, b) =>
  Math.sin(Math.PI * clamp((s - a) / (b - a)));

/* =====================================================
   PRINCIPAL NARRATIVE
   ===================================================== */

export const STAGES = Object.freeze([
  {
    jp: "気",
    en: "Ki",
    heading: "Ki — Energy",
    meaning: "Created potential energy.",
    start: 0,
    duration: 4
  },
  {
    jp: "気結び",
    en: "Ki musubi",
    heading: "Ki musubi",
    meaning: "Energies enter into relationship.",
    start: 4,
    duration: 10
  },
  {
    jp: "合気産び",
    en: "Aiki Musubi",
    heading: "Aiki Musubi",
    meaning: "Harmonized energies spontaneously generate.",
    start: 14,
    duration: 22
  },
  {
    jp: "実結び・実産び",
    en: "Mi musubi / Mi Musubi",
    heading: "Mi musubi / Mi Musubi",
    meaning: "Golden 実 particles emerge and feed the two Mi musubis.",
    start: 36,
    duration: 4
  },
  {
    jp: "聖都",
    en: "Seito",
    heading: "Seito",
    meaning: "A living expression of Aiki Musubi.",
    start: 40,
    duration: 6
  }
]);

const CAPTIONS = [
  {
    start: 0,
    jp: "気",
    heading: "Ki — Energy",
    meaning: "Created potential energy."
  },
  {
    start: 4,
    jp: "気結び",
    heading: "Ki musubi",
    meaning: "Energies enter into relationship."
  },
  {
    start: 9,
    jp: "気結び",
    heading: "Ki musubi",
    meaning: "Heaven and Earth connect."
  },
  {
    start: 14,
    jp: "気結び",
    heading: "Ki musubi",
    meaning: "Ai descends from Heaven and enters the relationship."
  },
  {
    start: 19,
    jp: "合気結び",
    heading: "Ai joins Ki musubi",
    meaning: "The relationship becomes harmonious."
  },
  {
    start: 26,
    jp: "合気産び",
    heading: "Aiki Musubi",
    meaning: "Through their union, the relationship becomes generative."
  },
  {
    start: 33,
    jp: "合気産び",
    heading: "Aiki Musubi",
    meaning: "Harmonized energies spontaneously generate."
  },
  {
    start: 36,
    jp: "実結び・実産び",
    heading: "Mi musubi / Mi Musubi",
    meaning: "Golden 実 particles emerge and feed the two Mi musubis."
  },
  {
    start: 40,
    jp: "聖都",
    heading: "Seito",
    meaning: "A living expression of Aiki Musubi."
  }
];

const FRUITS = [
  {
    jp: "実結び",
    en: "Mi musubi",
    meaning: "Cultivated fruition"
  },
  {
    jp: "実産び",
    en: "Mi Musubi",
    meaning: "Generative fruition"
  }
];

function captionIndex(s) {
  let i = 0;

  while (
    i + 1 < CAPTIONS.length &&
    s >= CAPTIONS[i + 1].start
  ) i++;

  return i;
}

function captionAge(s, i, key) {
  while (
    i > 0 &&
    CAPTIONS[i - 1][key] === CAPTIONS[i][key]
  ) i--;

  return i === 0 ? 1 : s - CAPTIONS[i].start;
}

/* =====================================================
   APPROVED CHOREOGRAPHY
   ===================================================== */

function transformation(s) {
  const nucleus = progress(s, 16.5, 19);
  const harmony = progress(s, 19, 26);

  return {
    descent: progress(s, 14, 16.5),

    nucleus,
    absorption: nucleus,

    descendingOpacity:
      progress(s, 14, 16.5) * (1 - nucleus),

    axis: progress(s, 9, 12.5),

    relayBirth: progress(s, 19, 21.5),
    relay: progress(s, 21, 24),

    landing: progress(s, 23.5, 26),
    slot: progress(s, 21, 24),

    relayOpacity:
      progress(s, 19, 21.5) *
      (1 - progress(s, 23.5, 26)),

    kiPulse: pulse(s, 26, 28.5),

    muFocus:
      progress(s, 27.5, 30) *
      (1 - progress(s, 30.5, 33)),

    transmutation: progress(s, 29.5, 32),
    finalGold: progress(s, 30.5, 33),

    generativity: progress(s, 30.5, 33),

    centerPulse: pulse(s, 16.5, 19),
    releasePulse: pulse(s, 19, 21.5),

    harmony,
    third: harmony
  };
}

/* =====================================================
   LIVING MANUSCRIPT PRESENTATION
   ===================================================== */

const CSS = `

:host {
  display:block;
  width:100%;
  min-width:0;

  --am-paper:var(--paper,#e8d7c7);
  --am-ink:var(--ink,#171411);
  --am-shu:var(--shu,#b02a20);
  --am-muted:var(--muted,#6b645d);

  --am-brush:var(--brush,${BRUSH});
  --am-serif:${SERIF};
}

*,*::before,*::after {
  box-sizing:border-box;
}

[hidden] {
  display:none!important;
}

.am-shell {
  width:100%;
  min-width:0;
  overflow:hidden;

  background:var(--am-paper);
  color:var(--am-ink);

  font-family:var(--am-serif);
  text-align:center;
  line-height:1.45;
}

#scene,
#field-wrap {
  position:relative;
  width:100%;
}

#field-wrap {
  background:var(--am-paper);
  isolation:isolate;
}

#paper {
  position:absolute;
  inset:0;

  width:100%;
  height:100%;

  pointer-events:none;
}

#field {
  position:relative;
  display:block;

  width:100%;
  height:clamp(280px,90vw,470px);

  background:transparent;
}

#pause {
  position:absolute;

  top:8px;
  right:8px;
  z-index:3;

  width:44px;
  height:44px;

  padding:0;

  border:1px solid transparent;
  border-radius:2px;

  background:transparent;
  color:#70634e;

  font:16px Georgia,serif;

  cursor:pointer;

  display:grid;
  place-items:center;
}

#pause:hover,
#pause:focus-visible {
  color:var(--am-shu);
  border-color:#b9a58d;
  background:#f2e7db80;
}

#pause:focus-visible {
  outline:2px solid var(--am-shu);
  outline-offset:2px;
}

#identity {
  display:grid;
  align-items:center;

  min-height:185px;
  padding:14px 12px 20px;

  background:var(--am-paper);
}

#single {
  display:grid;
  justify-items:center;

  gap:6px;
  min-width:0;
}

#jp,
.fruit-jp {
  font-family:var(--am-brush);
  font-size:clamp(30px,9vw,46px);

  line-height:1.3;
  white-space:nowrap;

  color:var(--am-shu);
  font-weight:400;
}

#jp {
  min-height:1.3em;
  max-width:100%;
}

#jp span {
  display:inline-block;
}

#heading,
.fruit-en {
  font-family:var(--am-serif);

  font-size:21px;
  line-height:1.25;
  letter-spacing:.025em;

  color:var(--am-ink);

  max-width:100%;
  overflow-wrap:anywhere;
}

#meaning,
.fruit-meaning,
#pair-note {
  margin:0;

  color:var(--am-muted);

  font-family:var(--am-serif);
  font-style:italic;
  font-size:17px;
  line-height:1.4;
}

#meaning {
  min-height:2.8em;
  max-width:540px;
}

#ai {
  text-align:center;
  overflow:visible;
}

#mu {
  position:relative;
  width:1em;
  transform-origin:center;
}

#new {
  position:absolute;
  inset:0;
}

#relay {
  position:absolute;
  top:0;
  left:0;

  opacity:0;
  pointer-events:none;

  z-index:2;

  color:#8d2c24;
  font-family:var(--am-brush);
}

#pair {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));

  gap:12px;

  width:100%;
  max-width:520px;

  margin:auto;
}

.fruit {
  display:grid;
  justify-items:center;
  align-content:start;

  gap:7px;

  min-width:0;
  padding:8px 2px;
}

.fruit+.fruit {
  border-left:1px solid #b8a68e66;
}

.fruit-jp {
  color:#8d713e;
  font-size:clamp(27px,8vw,40px);
}

.fruit-en {
  font-size:20px;
}

.fruit-meaning {
  font-size:16px;
}

#pair-note {
  grid-column:1 / -1;
  max-width:500px;
  margin:6px auto 0;
  color:#7b684b;
  font-size:16px;
}

.am-field-only #field {
  height:clamp(280px,90vw,420px);
}

@media(max-width:390px) {

  #field {
    height:clamp(265px,85vw,330px);
  }

  #identity {
    min-height:185px;
  }

  #heading {
    font-size:19px;
  }

  #meaning {
    font-size:16px;
    min-height:4.2em;
  }

  .fruit-en {
    font-size:18px;
  }

  .fruit-meaning,
  #pair-note {
    font-size:15px;
  }

}

@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after {
    transition:none!important;
  }
}

`;

/* =====================================================
   PROCEDURAL PIGMENT TEXTURES
   ===================================================== */

function rng(seed) {
  let v = seed >>> 0;

  return () => {
    v = (Math.imul(v, 1664525) + 1013904223) >>> 0;
    return v / 4294967296;
  };
}

function makeWash(kind, variant) {
  const n = 176;

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = n;

  const ctx = canvas.getContext("2d");

  const img = ctx.createImageData(n, n);
  const d = img.data;

  const rand = rng(
    731 +
    variant * 103 +
    ({ white: 1, indigo: 2, gold: 3, shu: 4 }[kind] || 0) * 997
  );

  const base =
    kind === "indigo"
      ? [62, 80, 94]
      : kind === "gold"
        ? [166, 126, 54]
        : kind === "shu"
          ? [176, 42, 32]
          : [251, 245, 229];

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5 - n / 2) / (n / 2);
      const v = (y + 0.5 - n / 2) / (n / 2);

      const a = Math.atan2(v, u);

      const edge =
        0.88 +
        0.065 * Math.sin(a * 3 + variant * 1.8) +
        0.045 * Math.cos(a * 7 - variant) +
        0.027 * Math.sin(a * 13 + variant * 3);

      const r = Math.hypot(u, v) / edge;

      const grain = rand();

      const cloud =
        0.5 +
        0.25 * Math.sin(u * 19 + v * 9 + variant) +
        0.25 * Math.cos(v * 24 - u * 7);

      const body =
        (1 - smooth((r - 0.15) / 0.84)) *
        (0.72 + 0.28 * cloud);

      const pool =
        Math.exp(
          -Math.pow((r - 0.79) / 0.075, 2)
        ) * 0.19;

      const feather =
        1 - smooth((r - 0.90) / 0.14);

      const alpha = clamp(
        (body + pool) *
        feather *
        (0.78 + 0.22 * grain)
      );

      const stain =
        kind === "white"
          ? smooth((r - 0.47) / 0.37) * 0.56
          : 0;

      const idx = (y * n + x) * 4;

      for (let k = 0; k < 3; k++) {
        d[idx + k] =
          lerp(
            base[k],
            [139, 126, 107][k],
            stain
          ) +
          (grain - 0.5) * 12;
      }

      d[idx + 3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(img, 0, 0);

  return canvas;
}

/* =====================================================
   WEB COMPONENT INITIALIZATION
   ===================================================== */

function mountVisualization(host) {
  const root =
    host.shadowRoot ||
    host.attachShadow({ mode: "open" });

  const fieldOnly =
    host.getAttribute("mode") === "field";

  const controls =
    host.getAttribute("controls") !== "false" &&
    !fieldOnly;

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const initial =
    host.hasAttribute("start")
      ? Number(host.getAttribute("start"))
      : (fieldOnly ? 43 : 0);

  const start =
    Number.isFinite(initial)
      ? Math.max(
          0,
          Math.min(CORE_DURATION - 0.01, initial)
        )
      : 0;

  root.innerHTML = `

    <style>${CSS}</style>

    <section class="am-shell${fieldOnly ? " am-field-only" : ""}">

      <div id="scene">

        <div id="field-wrap">

          <canvas
            id="paper"
            aria-hidden="true"
          ></canvas>

          <canvas
            id="field"
            role="img"
            aria-label="White and indigo ink enter relationship. Vermilion Ai descends from Heaven. Golden 実 particles feed the two Mi musubis, then Seito."
          ></canvas>

          <button
            id="pause"
            type="button"
            aria-label="Pause animation"
            title="Pause animation"
            ${controls ? "" : "hidden"}
          >Ⅱ</button>

        </div>

        <div
          id="identity"
          ${fieldOnly ? "hidden" : ""}
        >

          <div id="single">

            <div id="jp" lang="ja">気</div>

            <div id="heading">
              Ki — Energy
            </div>

            <p id="meaning">
              Created potential energy.
            </p>

          </div>

          <div id="pair" hidden>

            ${FRUITS.map(f => `

              <div class="fruit">

                <div
                  class="fruit-jp"
                  lang="ja"
                >${f.jp}</div>

                <div class="fruit-en">
                  ${f.en}
                </div>

                <p class="fruit-meaning">
                  ${f.meaning}
                </p>

              </div>

            `).join("")}

            <p id="pair-note">
              Golden 実 particles emerge and feed the two Mi musubis.
            </p>

          </div>

        </div>

        <span
          id="relay"
          aria-hidden="true"
        >合</span>

      </div>

    </section>

  `;

  const $ = id => root.getElementById(id);

  const cv = $("field");
  const paper = $("paper");

  const c = cv.getContext("2d");
  const pc = paper.getContext("2d");

  if (!c || !pc) {
    $("meaning").textContent =
      "Canvas is unavailable in this browser.";

    $("pause").hidden = true;

    return () => root.replaceChildren();
  }

  let W = 340;
  let H = 440;

  const stamps = Object.fromEntries(
    ["white", "indigo", "gold", "shu"].map(kind => [
      kind,
      Array.from(
        { length: 3 },
        (_, i) => makeWash(kind, i)
      )
    ])
  );

  const stars = Array.from(
    { length: 70 },
    (_, i) => ({
      a: i * 2.399963,
      u: random(i + 400),
      v: 0.02 + random(i + 500) * 0.04
    })
  );

  const seeds = Array.from(
    { length: 144 },
    (_, i) => ({
      a: i * 2.399963,
      p: random(i + 800),
      v: 0.035 + random(i + 900) * 0.05,
      size: 0.7 + random(i + 950),
      depth: random(i + 980)
    })
  );

  const MI_PARTICLES = Array.from(
    { length: 24 },
    (_, i) => ({
      side: i % 2,
      start: 36.05 + Math.floor(i / 2) * 0.19 + random(i + 1400) * 0.08,
      duration: 1.25 + random(i + 1500) * 0.55,
      sourceAngle: random(i + 1600) * TAU,
      sourceRadius: 0.05 + random(i + 1700) * 0.12,
      bend: (random(i + 1800) - 0.5) * 0.34,
      size: 9 + random(i + 1900) * 5
    })
  );

  function drawPaper() {
    const w = Math.max(1, Math.ceil(W));
    const h = Math.max(1, Math.ceil(H));

    const temp = document.createElement("canvas");
    temp.width = w;
    temp.height = h;

    const p = temp.getContext("2d");

    const im = p.createImageData(w, h);
    const d = im.data;

    const rand = rng(271828);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const grain = (rand() - 0.5) * 11;

        const cloud =
          2.7 * Math.sin(x * 0.031 + y * 0.017) +
          1.6 * Math.cos(y * 0.065 - x * 0.018);

        const edge =
          -2.2 * Math.hypot(
            (x - w / 2) / w,
            (y - h / 2) / h
          );

        const j = (y * w + x) * 4;

        const n = grain + cloud + edge;

        d[j] = 232 + n;
        d[j + 1] = 215 + n;
        d[j + 2] = 199 + n;
        d[j + 3] = 255;
      }
    }

    p.putImageData(im, 0, 0);

    p.lineWidth = 0.45;

    for (let i = 0; i < Math.floor(w * h / 380); i++) {
      const x = rand() * w;
      const y = rand() * h;

      p.strokeStyle =
        rand() > 0.5
          ? "rgba(122,101,75,.10)"
          : "rgba(255,252,240,.22)";

      p.beginPath();
      p.moveTo(x, y);

      p.quadraticCurveTo(
        x + 2,
        y - 1,
        x + 2 + rand() * 4,
        y + (rand() - 0.5) * 2
      );

      p.stroke();
    }

    pc.clearRect(0, 0, W, H);
    pc.drawImage(temp, 0, 0, W, H);
  }

  function wash(x, y, r, kind, opacity, variant = 0) {
    if (r < 0.1 || opacity <= 0.001) return;

    c.globalAlpha = clamp(opacity);

    c.drawImage(
      stamps[kind][variant % 3],
      x - r,
      y - r,
      r * 2,
      r * 2
    );

    c.globalAlpha = 1;
  }

  function dot(x, y, r, color, opacity) {
    if (opacity <= 0.001) return;

    c.globalAlpha = clamp(opacity);
    c.fillStyle = color;

    c.beginPath();

    c.ellipse(
      x, y,
      Math.max(0.1, r),
      Math.max(0.1, r * 0.75),
      0.45,
      0,
      TAU
    );

    c.fill();
    c.globalAlpha = 1;
  }

  function glyph(
    value, x, y, size, color,
    opacity = 1,
    font = BRUSH
  ) {
    if (opacity <= 0.001) return;

    c.save();

    c.globalAlpha = clamp(opacity);

    c.textAlign = "center";
    c.textBaseline = "middle";

    c.font = `${size}px ${font}`;
    c.fillStyle = color;

    c.fillText(value, x, y);

    c.restore();
  }

  function drawBackground(X, Y, t) {
    c.clearRect(0, 0, W, H);

    c.globalCompositeOperation = "source-over";

    for (const s of stars) {
      const u =
        ((s.u - t * s.v) % 1 + 1) % 1;

      const r =
        Math.hypot(W, H) * 0.67 *
        Math.pow(u, 1.6);

      const x = X + r * Math.cos(s.a);
      const y = Y + r * Math.sin(s.a);

      dot(
        x, y,
        0.35 + u * 0.85,
        "#80725d",
        Math.sin(u * Math.PI) * 0.20
      );
    }
  }

  function drawAxis(X, entrance) {
    if (entrance <= 0.001) return;

    const top = 44;
    const bottom = H - 44;

    const length =
      (bottom - top) * entrance;

    c.save();

    c.lineCap = "round";

    c.strokeStyle = "rgba(177,139,65,.22)";
    c.lineWidth = 4;

    c.beginPath();
    c.moveTo(X, top);
    c.lineTo(X + 0.4, top + length);
    c.stroke();

    c.strokeStyle = "#a08043";
    c.lineWidth = 1.2;

    c.beginPath();
    c.moveTo(X, top);
    c.lineTo(X, top + length);
    c.stroke();

    c.restore();

    wash(
      X, 58, 15,
      "gold",
      0.35 * entrance
    );

    dot(
      X, 58, 2.3,
      "#a08043",
      entrance
    );

    const earth =
      smooth((entrance - 0.8) / 0.2);

    wash(
      X, H - 58, 15,
      "gold",
      0.35 * earth
    );

    dot(
      X, H - 58, 2.3,
      "#a08043",
      earth
    );

    glyph(
      "天", X, 23, 23,
      "#77613c", entrance
    );

    glyph(
      "HEAVEN", X, 39, 9,
      "#77613c", entrance, SERIF
    );

    glyph(
      "地", X, H - 20, 23,
      "#77613c", earth
    );

    glyph(
      "EARTH", X, H - 37, 9,
      "#77613c", earth, SERIF
    );
  }

  function drawDescendingAi(X, Y, trans) {
    const f = trans.descendingOpacity;

    if (f <= 0.001) return;

    const y =
      48 + (Y - 48) * trans.descent;

    const size =
      Math.min(43, W * 0.12) *
      (1 - 0.65 * trans.absorption);

    wash(
      X, y,
      52 * (1 - 0.35 * trans.absorption),
      "shu",
      0.48 * f,
      1
    );

    glyph(
      "合", X, y, size,
      "#8f2e24", f
    );
  }

  function ringPath(X, Y, r, variant) {
    c.beginPath();

    for (let j = 0; j <= 96; j++) {
      const a = j / 96 * TAU;

      const rr = r * (
        1 +
        0.007 * Math.sin(a * 7 + variant) +
        0.004 * Math.cos(a * 13 - variant)
      );

      const x = X + rr * Math.cos(a);
      const y = Y + rr * Math.sin(a);

      if (j === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }

    c.closePath();
  }

  function pearlRing(
    X, Y, R, u, k, opacity, t
  ) {
    const radius =
      R * (1.95 + u * 1.16);

    const fade =
      Math.sin(Math.PI * u) *
      STYLE.radiation *
      opacity;

    if (fade <= 0.001) return;

    c.save();

    ringPath(X, Y, radius, k);

    c.strokeStyle =
      `rgba(129,119,102,${fade * 0.45})`;

    c.lineWidth = 5;
    c.stroke();

    c.strokeStyle =
      `rgba(151,124,76,${fade * 1.7})`;

    c.lineWidth = 1.2;
    c.stroke();

    c.restore();
  }

  function sphereRadius(R, growth) {
    return R * (
      0.15 +
      (STYLE.sphereFinalRadius - 0.15) * growth
    );
  }

  function drawGoldenSphere(
    X, Y, R, growth, opacity, t,
    formation = 1
  ) {
    if (
      opacity <= 0.001 ||
      formation <= 0.001
    ) return;

    const radius =
      sphereRadius(R, growth) *
      (0.99 + 0.01 * Math.sin(t * 0.7)) *
      formation;

    const transparency =
      1 - 0.88 * smooth(growth * 2);

    wash(
      X, Y,
      radius * 1.28,
      "gold",
      (0.22 + growth * 0.14) * opacity,
      1
    );

    wash(
      X, Y,
      radius,
      "gold",
      (0.72 * transparency + growth * 0.14) * opacity,
      0
    );

    if (growth > 0.001) {
      c.save();

      ringPath(X, Y, radius, 3);

      c.strokeStyle =
        `rgba(166,126,54,${0.24 * growth * opacity})`;

      c.lineWidth = 3;
      c.stroke();

      c.strokeStyle =
        `rgba(146,111,50,${0.36 * growth * opacity})`;

      c.lineWidth = 0.9;
      c.stroke();

      c.restore();
    }

    wash(
      X, Y,
      Math.max(R * 0.2, radius * 0.65),
      "gold",
      0.16 * growth * opacity,
      2
    );
  }

  function drawFruit(
    X, Y, R, growth, opacity, t
  ) {
    if (opacity <= 0.001) return;

    for (let i = 0; i < seeds.length; i++) {
      const p = seeds[i];

      const extra =
        i < 46
          ? 1
          : smooth(
              growth * 2 -
              (i - 46) / (seeds.length - 46)
            );

      const u =
        (t * p.v + p.p) % 1;

      const a =
        p.a + u * 0.65 + t * 0.02;

      const r =
        R * (0.13 + u * (2.4 + growth * 0.65));

      const x = X + r * Math.cos(a);

      const y =
        Y + r * Math.sin(a) *
        (0.88 + p.depth * 0.12);

      const f =
        Math.pow(Math.sin(u * Math.PI), 0.8) *
        opacity * extra;

      wash(
        x, y,
        3 + p.size * 1.6,
        "gold",
        f * 0.19,
        i % 3
      );

      dot(
        x, y,
        p.size * (0.7 + u * 0.5),
        i % 3 === 0 ? "#a3823e" : "#bd9b53",
        f * 0.8
      );
    }
  }

  function drawMiFruitionFeeds(X, Y, s) {
    const targets = [
      {
        x: X - W * 0.19,
        y: H * 0.87
      },
      {
        x: X + W * 0.19,
        y: H * 0.87
      }
    ];

    const receive = progress(s, 36.1, 39.8);

    for (let side = 0; side < 2; side++) {
      const target = targets[side];

      wash(
        target.x,
        target.y,
        22 + 4 * Math.sin((s - 36) * 2.1 + side),
        "gold",
        0.16 * receive,
        side
      );

      wash(
        target.x,
        target.y,
        10,
        "gold",
        0.20 * receive,
        side + 1
      );

      glyph(
        "実",
        target.x,
        target.y,
        16,
        "#9e7c37",
        0.22 * receive
      );
    }

    for (const p of MI_PARTICLES) {
      const u = clamp((s - p.start) / p.duration);

      if (u <= 0 || u >= 1) continue;

      const target = targets[p.side];

      const sourceRadius = Math.min(W, H) * p.sourceRadius;

      const x0 =
        X + Math.cos(p.sourceAngle) * sourceRadius;

      const y0 =
        Y + Math.sin(p.sourceAngle) * sourceRadius * 0.78;

      const controlX =
        lerp(
          X,
          target.x,
          0.5
        ) + (p.side ? 1 : -1) * W * (0.05 + p.bend);

      const controlY =
        lerp(
          Y,
          target.y,
          0.55
        ) - H * 0.07 + Math.sin(p.start * 7) * 6;

      const oneMinus = 1 - u;

      const x =
        oneMinus * oneMinus * x0 +
        2 * oneMinus * u * controlX +
        u * u * target.x;

      const y =
        oneMinus * oneMinus * y0 +
        2 * oneMinus * u * controlY +
        u * u * target.y;

      const fade =
        smooth(u * 2.5) *
        (1 - smooth((u - 0.82) / 0.18));

      const size =
        p.size * (1 + 0.08 * Math.sin(u * TAU));

      wash(
        x,
        y,
        size * 1.55,
        "gold",
        0.18 * fade,
        p.side
      );

      glyph(
        "実",
        x,
        y,
        size,
        "#98773a",
        0.92 * fade
      );

      if (u > 0.78) {
        wash(
          target.x,
          target.y,
          16 + 8 * (u - 0.78) / 0.22,
          "gold",
          0.14 * fade,
          p.side + 1
        );
      }
    }
  }

  function drawLivingField({
    X, Y, t,
    join = 1,
    harmony = 1,
    generativity = 1,
    nucleus = generativity,
    axis = 1,
    growth = 0,
    fruitGrowth = growth,
    trans = null,
    third = 0
  }) {
    const R =
      Math.min(W * 0.165, H * 0.145);

    const angle = t * 0.58;

    const tilt =
      1.13 + 0.08 * Math.sin(t * 0.05);

    const orbit =
      R * (1.6 - 0.6 * harmony);

    function project(a, r = orbit) {
      const z =
        r * Math.sin(a) * Math.cos(tilt);

      const s =
        520 / (520 - z);

      return {
        x: X + r * Math.cos(a) * s,
        y: Y + r * Math.sin(a) * Math.sin(tilt) * s,
        z,
        s
      };
    }

    if (growth > 0.001) {
      drawGoldenSphere(
        X, Y, R, growth, nucleus, t
      );
    }

    if (harmony > 0.001) {
      for (let k = 0; k < 3; k++) {
        pearlRing(
          X, Y,
          R * (1 + growth * 0.14),
          (t * 0.045 + k / 3) % 1,
          k, harmony, t
        );
      }
    }

    drawAxis(X, axis);

    const phases = [
      Math.PI / 6 * third,
      Math.PI - Math.PI / 6 * third,
      Math.PI * 1.5
    ];

    const colors = [
      "white",
      "indigo",
      "shu"
    ];

    for (let i = 0; i < 3; i++) {
      const strength =
        i === 2 ? third : 1;

      if (strength <= 0.001) continue;

      const radius =
        i === 2 ? orbit * third : orbit;

      for (let j = 76; j >= 1; j--) {
        const u = j / 76;

        const rr =
          radius +
          R * 0.91 *
          Math.sin(u * Math.PI / 2) *
          (i === 2 ? third : 1);

        const p = project(
          angle +
          phases[i] -
          u * Math.PI *
          (1 - third / 3) *
          STYLE.trails,
          rr
        );

        const size =
          R * (
            0.035 +
            0.67 * Math.pow(1 - u, 1.15)
          );

        const f =
          Math.pow(1 - u, 0.65) *
          STYLE.trails *
          join *
          strength;

        wash(
          p.x, p.y,
          size * 1.3,
          colors[i],
          f * 0.125,
          j % 3
        );

        if (j % 2 === 0) {
          wash(
            p.x, p.y,
            size * 0.65,
            colors[i],
            f * 0.045,
            (j + 1) % 3
          );
        }

        if (i !== 2 && generativity > 0) {
          wash(
            p.x, p.y,
            size * 0.85,
            "gold",
            f * generativity * 0.032,
            j % 3
          );
        }
      }
    }

    const pair = [0, 1, 2]
      .filter(
        i => i !== 2 || third > 0.001
      )
      .map(i => {
        const p = project(
          angle + phases[i],
          i === 2 ? orbit * third : orbit
        );

        if (i === 2) {
          return {
            ...p,
            i,
            strength: third
          };
        }

        const fx =
          X + (i ? 1 : -1) * R * 1.2 +
          Math.sin(t * 0.2 + i) * 8;

        const fy =
          Y + (i ? -1 : 1) * R * 0.8 +
          Math.cos(t * 0.2 + i) * 8;

        return {
          x: fx + (p.x - fx) * join,
          y: fy + (p.y - fy) * join,
          z: p.z * join,
          s: 1 + (p.s - 1) * join,
          i,
          strength: 1
        };
      })
      .sort((a, b) => a.z - b.z);

    for (const p of pair) {
      const r = R * p.s;

      const kind = colors[p.i];
      const f = p.strength;

      wash(
        p.x, p.y,
        r * 1.25,
        kind,
        0.56 * f,
        p.i
      );

      wash(
        p.x, p.y,
        r * 0.84,
        kind,
        0.52 * f,
        (p.i + 1) % 3
      );

      if (p.i !== 2) {
        wash(
          p.x, p.y,
          r * 1.05,
          "gold",
          generativity * 0.12
        );
      }

      glyph(
        p.i === 2 ? "合" : "気",
        p.x,
        p.y + r * 0.04,
        r * 0.76,
        p.i === 1
          ? "#f7eee0"
          : p.i === 2
            ? "#8f2e24"
            : "#514a3f",
        f
      );
    }

    if (nucleus > 0.001) {
      wash(
        X, Y,
        R * 0.72,
        "gold",
        (0.38 + growth * 0.12) * nucleus,
        1
      );

      wash(
        X, Y,
        R * 2.15,
        "gold",
        generativity * 0.08 *
        (0.96 + 0.04 * Math.sin(t * 0.23)),
        2
      );

      wash(
        X, Y,
        R * 0.36,
        "gold",
        0.76 * nucleus * (1 - growth * 0.5)
      );

      wash(
        X, Y,
        R * 0.19,
        "white",
        0.62 * nucleus * (1 - growth * 0.65)
      );

      if (growth <= 0.001) {
        drawGoldenSphere(
          X, Y, R, 0, nucleus, t,
          trans ? trans.nucleus : 1
        );
      }
    }

    if (generativity > 0.001) {
      drawFruit(
        X, Y, R,
        fruitGrowth,
        generativity,
        t
      );
    }

    if (trans) {
      wash(
        X, Y,
        R * 1.15,
        "gold",
        trans.centerPulse * 0.45,
        2
      );

      wash(
        X, Y,
        R * 0.4,
        "white",
        trans.centerPulse * 0.65
      );

      wash(
        X, Y,
        R * 0.8,
        "gold",
        trans.releasePulse * 0.3,
        1
      );

      drawDescendingAi(X, Y, trans);
    }
  }

  const jp = $("jp");
  const heading = $("heading");
  const meaning = $("meaning");
  const relay = $("relay");
  const scene = $("scene");
  const pause = $("pause");
  const single = $("single");
  const pairBlock = $("pair");

  let clock =
    reduced.matches ? 43 : start;

  let renderTime = clock;

  let previous = 0;
  let frame = 0;
  let lastDraw = 0;

  let paused =
    reduced.matches ||
    host.getAttribute("autoplay") === "false";

  let visible =
    typeof IntersectionObserver === "undefined";

  let disposed = false;

  function fitTitle(text) {
    jp.style.fontSize = `${Math.min(
      46,
      Math.max(19, W * 0.12),
      Math.max(
        19,
        (W - 12) /
        Math.max(1, Array.from(text).length)
      )
    )}px`;
  }

  function reveal(el, age, brush = false) {
    const p =
      reduced.matches
        ? 1
        : progress(
            age,
            0,
            brush ? 0.65 : 0.45
          );

    el.style.opacity =
      String(0.22 + 0.78 * p);

    el.style.filter =
      p >= 0.999
        ? "none"
        : `blur(${(1 - p) * (brush ? 2 : 1)}px)`;

    el.style.transform =
      p >= 0.999
        ? "none"
        : `translateY(${(1 - p) * (brush ? 2 : 1)}px)`;
  }

  function setText(el, value) {
    if (el.textContent !== value) {
      el.textContent = value;
    }
  }

  function showPair(s) {
    single.hidden = true;
    pairBlock.hidden = false;
    reveal(pairBlock, s - 36, true);
  }

  function showSingle() {
    single.hidden = false;
    pairBlock.hidden = true;
  }

  function updateEnglish(s, i) {
    const cap = CAPTIONS[i];

    setText(heading, cap.heading);
    setText(meaning, cap.meaning);

    reveal(
      heading,
      captionAge(s, i, "heading")
    );

    reveal(
      meaning,
      captionAge(s, i, "meaning")
    );
  }

  function title(s, i) {
    const cap = CAPTIONS[i];

    showSingle();

    if (jp.dataset.key !== cap.jp) {
      jp.textContent = cap.jp;
      jp.dataset.key = cap.jp;
    }

    fitTitle(cap.jp);

    reveal(
      jp,
      captionAge(s, i, "jp"),
      true
    );

    updateEnglish(s, i);
  }

  function transformTitle(trans, s, i) {
    showSingle();

    if (jp.dataset.key !== "transform") {
      jp.innerHTML =
        '<span id="ai">合</span>' +
        '<span id="ki">気</span>' +
        '<span id="mu">' +
          '<span id="old">結</span>' +
          '<span id="new">産</span>' +
        '</span>' +
        '<span>び</span>';

      jp.dataset.key = "transform";
    }

    reveal(jp, 1, true);

    fitTitle("合気産び");

    const ai = $("ai");
    const mu = $("mu");
    const ki = $("ki");

    ai.style.width =
      trans.slot + "em";

    ai.style.opacity =
      trans.landing;

    ai.style.color = "#8f2e24";

    $("old").style.opacity =
      1 - trans.transmutation;

    $("new").style.opacity =
      trans.transmutation;

    ki.style.color = `rgb(
      ${Math.round(lerp(176,160,trans.kiPulse))},
      ${Math.round(lerp(42,119,trans.kiPulse))},
      ${Math.round(lerp(32,46,trans.kiPulse))}
    )`;

    ki.style.textShadow =
      trans.kiPulse > 0.001
        ? `0 0 ${trans.kiPulse * 9}px rgba(184,154,87,.55)`
        : "none";

    const accent =
      trans.muFocus;

    const transformed =
      trans.transmutation > 0.001 ||
      accent > 0.001;

    mu.style.color =
      transformed
        ? `rgb(
          ${Math.round(lerp(146,190,accent))},
          ${Math.round(lerp(113,45,accent))},
          ${Math.round(lerp(55,32,accent))}
        )`
        : "var(--am-shu)";

    mu.style.textShadow =
      accent > 0.001
        ? `0 0 ${accent * 8}px rgba(176,42,32,.30)`
        : trans.finalGold > 0.001
          ? "0 0 4px rgba(184,154,87,.25)"
          : "none";

    mu.style.transform =
      reduced.matches
        ? "none"
        : `scale(${1 + 0.18 * accent})`;

    if (s >= 33) {
      const q =
        reduced.matches
          ? 1
          : progress(s, 33, 33.65);

      mu.style.color = `rgb(
        ${Math.round(lerp(146,176,q))},
        ${Math.round(lerp(113,42,q))},
        ${Math.round(lerp(55,32,q))}
      )`;

      mu.style.textShadow = "none";
    }

    updateEnglish(s, i);

    if (
      trans.relayOpacity > 0.001 &&
      !fieldOnly
    ) {
      const a =
        ai.getBoundingClientRect();

      const rect =
        scene.getBoundingClientRect();

      const x = lerp(
        W / 2,
        a.left - rect.left + a.width / 2,
        smooth((trans.relay - 0.42) / 0.58)
      );

      const y = lerp(
        H * 0.48,
        a.top - rect.top + a.height / 2,
        trans.relay
      );

      relay.style.fontSize = lerp(
        Math.min(43, W * 0.12),
        parseFloat(
          getComputedStyle(ai).fontSize
        ),
        trans.relay
      ) + "px";

      relay.style.opacity =
        trans.relayOpacity;

      relay.style.transform =
        `translate(${x}px,${y}px) translate(-50%,-50%)`;
    }
  }

  function draw() {
    if (disposed) return;

    const s = clock;
    const t = renderTime * STYLE.speed;

    const X = W / 2;
    const Y = H * 0.48;

    const i = captionIndex(s);

    drawBackground(X, Y, t);

    relay.style.opacity = 0;

    cv.style.opacity =
      reduced.matches
        ? 1
        : 1 - progress(s, 44, 46);

    if (s < 9) {
      drawLivingField({
        X, Y, t,
        join: progress(s, 4, 7),
        harmony: 0,
        generativity: 0,
        axis: 0
      });

      title(s, i);
    }

    else if (s < 33.65) {
      const trans =
        transformation(s);

      drawLivingField({
        X, Y, t,
        join: 1,
        harmony: trans.harmony,
        nucleus: trans.nucleus,
        generativity: trans.generativity,
        axis: trans.axis,
        third: trans.third,
        trans
      });

      transformTitle(trans, s, i);
    }

    else {
      const growth =
        progress(s, 40, 42.5);

      const fruitGrowth =
        0.75 * progress(s, 36, 39) +
        0.25 * growth;

      drawLivingField({
        X, Y, t,
        join: 1,
        harmony: 1,
        generativity: 1,
        nucleus: 1,
        axis: 1,
        third: 1,
        growth,
        fruitGrowth
      });

      if (s >= 36 && s < 40.25) {
        drawMiFruitionFeeds(X, Y, s);
      }

      if (s >= 36 && s < 40) {
        showPair(s);
      } else {
        title(s, i);
      }
    }

    const label =
      paused
        ? "Resume animation"
        : "Pause animation";

    setText(
      pause,
      paused ? "▶" : "Ⅱ"
    );

    pause.setAttribute(
      "aria-label",
      label
    );

    pause.title = label;
  }

  function resize() {
    if (disposed) return;

    W =
      cv.clientWidth ||
      host.clientWidth ||
      340;

    H =
      cv.clientHeight ||
      350;

    const d = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    for (const canvas of [cv, paper]) {
      canvas.width =
        Math.round(W * d);

      canvas.height =
        Math.round(H * d);
    }

    c.setTransform(d, 0, 0, d, 0, 0);
    pc.setTransform(d, 0, 0, d, 0, 0);

    drawPaper();
    draw();
  }

  function canAnimate() {
    return (
      !disposed &&
      !paused &&
      visible &&
      !document.hidden
    );
  }

  function stop() {
    if (frame) {
      cancelAnimationFrame(frame);
    }

    frame = 0;
    previous = 0;
    lastDraw = 0;
  }

  function schedule() {
    if (!frame && canAnimate()) {
      frame = requestAnimationFrame(tick);
    }
  }

  function updatePlayback() {
    if (canAnimate()) {
      schedule();
    } else {
      stop();
    }
  }

  function tick(now) {
    frame = 0;

    if (!canAnimate()) {
      previous = 0;
      return;
    }

    const dt =
      previous
        ? Math.min(
            0.05,
            Math.max(
              0,
              (now - previous) / 1000
            )
          )
        : 0;

    previous = now;

    clock += dt;
    renderTime += dt;

    if (clock >= CORE_DURATION) {
      clock %= CORE_DURATION;
      renderTime = clock;
    }

    if (now - lastDraw >= 30) {
      draw();
      lastDraw = now;
    }

    schedule();
  }

  pause.onclick = () => {
    paused = !paused;
    draw();
    updatePlayback();
  };

  const onMotion = () => {
    if (reduced.matches) {
      paused = true;
      clock = 43;
      renderTime = clock;
      draw();
    }

    updatePlayback();
  };

  reduced.addEventListener?.(
    "change",
    onMotion
  );

  const observer =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(resize)
      : null;

  observer?.observe(cv);

  const intersection =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(entries => {
          visible =
            entries[0]?.isIntersecting ?? true;

          updatePlayback();

        }, {
          threshold: 0.01
        })
      : null;

  intersection?.observe(scene);

  const onVisibility =
    () => updatePlayback();

  document.addEventListener(
    "visibilitychange",
    onVisibility
  );

  window.addEventListener(
    "resize",
    resize
  );

  const onFonts = () => {
    if (!disposed) draw();
  };

  document.fonts?.ready.then(onFonts);

  resize();
  updatePlayback();

  return () => {
    disposed = true;

    stop();

    observer?.disconnect();
    intersection?.disconnect();

    reduced.removeEventListener?.(
      "change",
      onMotion
    );

    document.removeEventListener(
      "visibilitychange",
      onVisibility
    );

    window.removeEventListener(
      "resize",
      resize
    );

    root.replaceChildren();
  };
}

/* =====================================================
   REGISTER INDEPENDENT SEITO-RYU WEB COMPONENT
   ===================================================== */

export class SeitoRyuMusubiElement extends HTMLElement {

  static observedAttributes = [
    "mode",
    "start",
    "controls",
    "autoplay"
  ];

  connectedCallback() {
    if (!this.cleanup) {
      this.cleanup =
        mountVisualization(this);
    }
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = null;
  }

  attributeChangedCallback(
    name, oldValue, newValue
  ) {
    if (
      oldValue !== newValue &&
      this.isConnected &&
      this.cleanup
    ) {
      this.cleanup();

      this.cleanup =
        mountVisualization(this);
    }
  }
}

if (!customElements.get("seito-ryu-musubi")) {
  customElements.define(
    "seito-ryu-musubi",
    SeitoRyuMusubiElement
  );
}

/* END — V1.5.3 THE LIVING MANUSCRIPT */