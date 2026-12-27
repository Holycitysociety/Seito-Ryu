/* =====================================================
   SEITO — SEITO-RYU MUSUBI VISUALIZATION
   Version 1.2

   気 → 気結び → 合気産び → 聖都流

   Independent ryū-specific web component.

   Original radial plasma rendering retained.
   Seven seconds per deliberate movement.
   Separate seven-second textual reading intervals.

   Continuous ceremonial narrative.
   No stage navigation.
   No institutional navigation.
   No timeline or replay controls.

   Minimal accessible pause control.

   Animation suspends outside the viewport
   and when the browser document is inactive.

   No additional network requests during repetition.

   Independent of React, Thirdweb and authentication.
   ===================================================== */

const TAU = Math.PI * 2;

const BEAT = 7;

const at = n => n * BEAT;

const CORE_DURATION = at(28);

/* ORIGINAL APPROVED RADIAL PLASMA SETTINGS */

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1,
  sphereFinalRadius: 2.75
};

const ICE = "203,239,255";
const INDIGO = "89,129,255";
const GOLD = "255,214,100";

const clamp = v =>
  Math.max(0, Math.min(1, v));

const smooth = v => {
  const u = clamp(v);
  return u * u * (3 - 2 * u);
};

const lerp = (a, b, t) =>
  a + (b - a) * t;

const random = i => {
  const n =
    Math.sin(i * 127.1 + 311.7) * 43758.5453;

  return n - Math.floor(n);
};

const progress = (elapsed, start, end) =>
  smooth((elapsed - start) / (end - start));

const pulse = (elapsed, start, end) =>
  Math.sin(
    Math.PI *
    clamp((elapsed - start) / (end - start))
  );

const movement = (s, beat) =>
  progress(s, at(beat), at(beat + 1));

const illumination = (s, beat) =>
  pulse(s, at(beat), at(beat + 1));

/* =====================================================
   PRINCIPAL NARRATIVE
   ===================================================== */

export const STAGES = Object.freeze([
  {
    jp: "気",
    en: "Ki",
    heading: "Ki — Energy",
    meaning: "Created potential.",
    start: at(0),
    duration: at(2)
  },
  {
    jp: "気結び",
    en: "Ki musubi",
    heading: "Ki musubi",
    meaning: "Energies enter into relationship.",
    start: at(2),
    duration: at(2)
  },
  {
    jp: "合気産び",
    en: "Aiki Musubi",
    heading: "Aiki Musubi",
    meaning: "Harmonized energies spontaneously generate.",
    start: at(4),
    duration: at(20)
  },
  {
    jp: "聖都流",
    en: "Seito-ryū",
    heading: "Seito-ryū",
    meaning: "One living expression of Aiki Musubi.",
    start: at(24),
    duration: at(4)
  }
]);

/* =====================================================
   CEREMONIAL CHOREOGRAPHY

   Each numbered beat lasts seven seconds.

   00  Ki emerges
   01  Ki holds
   02  Ki enter into relationship
   03  Ki musubi title and explanation

   04  Heaven–Earth explanation
   05  Heaven–Earth axis establishes fully
   06  Ai descent explanation
       Completed axis holds

   07  Ai descends
   08  Nucleus explanation
   09  Ai enters the nucleus

   10  Harmony explanation
   11  Second Ai relay emerges
   12  Ai travels toward the title
   13  Ai lands in the title

   14  Ki illumination explanation
   15  Ki illuminates

   16  Generative transformation explanation
   17  Mu becomes vermilion
   18  結 transforms into 産
   19  Mu returns to gold

   20  Aiki Musubi heading and explanation
   21  Generativity emerges
   22  Completed Aiki Musubi explanation
   23  Completed title settles

   24  Golden sphere expands
   25  Seito-ryū title and explanation
   26  Completed manifestation holds
   27  Field gently fades

   Return to beat 00.

   Total duration: 196 seconds.

   Continuous rotational motion retains
   its original speed and geometry.
   ===================================================== */

function transformation(s) {

  const descent =
    movement(s, 7);

  const nucleus =
    movement(s, 9);

  const absorption =
    nucleus;

  const relayBirth =
    movement(s, 11);

  const relay =
    movement(s, 12);

  const landing =
    movement(s, 13);

  const muFocus =
    movement(s, 17) *
    (1 - movement(s, 19));

  const harmony =
    progress(s, at(11), at(14));

  return {
    descent,
    nucleus,
    absorption,
    relayBirth,
    relay,
    landing,

    slot:
      movement(s, 12),

    kiPulse:
      illumination(s, 15),

    muFocus,

    transmutation:
      movement(s, 18),

    finalGold:
      movement(s, 19),

    generativity:
      movement(s, 21),

    centerPulse:
      illumination(s, 9),

    releasePulse:
      illumination(s, 11),

    harmony,

    third:
      harmony,

    axis:
      movement(s, 5),

    /*
     * Ai cannot appear until beat 07.
     *
     * The Heaven–Earth axis completes
     * at the end of beat 05.
     *
     * Beat 06 provides a full seven-second
     * interval with the completed axis.
     */

    descendingOpacity:
      movement(s, 7) *
      (1 - absorption),

    relayOpacity:
      relayBirth *
      (1 - landing)
  };
}

/* =====================================================
   TEXTUAL NARRATIVE

   Text changes receive their own intervals.
   Captions remain fully readable.

   No rapid fading of explanatory text.
   ===================================================== */

const CAPTIONS = [
  {
    beat: 4,
    heading: "Ki musubi",
    meaning: "Heaven and Earth establish the axis."
  },
  {
    beat: 6,
    heading: "Ki musubi",
    meaning: "Ai descends from Heaven."
  },
  {
    beat: 8,
    heading: "Ki musubi",
    meaning: "Ai enters the center."
  },
  {
    beat: 10,
    heading: "Ai joins the action",
    meaning: "Harmony arises through participation."
  },
  {
    beat: 14,
    heading: "Ai joins the action",
    meaning: "Ki is illuminated through relationship."
  },
  {
    beat: 16,
    heading: "Ai joins the action",
    meaning: "Musubi becomes generative."
  },
  {
    beat: 20,
    heading: "Aiki Musubi",
    meaning: "Through their union, the whole field becomes generative."
  },
  {
    beat: 22,
    heading: "Aiki Musubi",
    meaning: "Harmonized energies spontaneously generate."
  }
];

function captionAt(s) {

  let result = CAPTIONS[0];

  for (const caption of CAPTIONS) {

    if (s >= at(caption.beat)) {
      result = caption;
    } else {
      break;
    }

  }

  return result;
}

/* =====================================================
   RYU-SPECIFIC PRESENTATION

   Original parchment, ink and vermilion interface.
   Stage buttons and lower navigation removed.
   ===================================================== */

const CSS = `

:host {
  display:block;
  width:100%;
  min-width:0;

  --am-paper:var(--paper,#e8d7c7);
  --am-folio:var(--folio,#f2e7db);
  --am-ink:var(--ink,#171411);
  --am-muted:var(--muted,#6b645d);
  --am-shu:var(--shu,#b02a20);
  --am-line:#bba895;

  --am-brush:var(
    --brush,
    "Yuji Syuku",
    "Hiragino Mincho ProN",
    "Yu Mincho",
    serif
  );

  --am-serif:
    "Bodoni 72",
    Baskerville,
    "Iowan Old Style",
    "Times New Roman",
    serif;
}

*,
*::before,
*::after {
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

#scene {
  position:relative;
  width:100%;
}

#field-wrap {
  position:relative;
  background:#02040e;
}

#field {
  display:block;

  width:100%;
  height:clamp(280px,90vw,470px);

  background:#02040e;
}

/* Minimal accessibility control */

#pause {
  position:absolute;

  top:10px;
  right:10px;

  z-index:3;

  display:flex;
  align-items:center;
  justify-content:center;

  width:44px;
  height:44px;

  padding:0;

  border:1px solid transparent;
  border-radius:4px;

  background:transparent;
  color:rgba(255,227,160,.72);

  font-family:Georgia,serif;
  font-size:16px;

  cursor:pointer;
}

#pause:hover,
#pause:focus-visible {
  color:#ffe3a0;
  border-color:rgba(255,227,160,.45);
  background:#0e1b4680;
}

#pause:focus-visible {
  outline:2px solid #ffe3a0;
  outline-offset:2px;
}

/* Original textual presentation */

#identity {
  display:flex;
  flex-direction:column;

  align-items:center;
  justify-content:center;

  min-height:150px;

  gap:7px;
  padding:18px 14px;

  background:var(--am-paper);
}

#jp {
  color:var(--am-shu);

  font-family:var(--am-brush);
  font-size:clamp(30px,9vw,46px);

  line-height:1.3;
  white-space:nowrap;

  min-height:1.3em;
  max-width:100%;
}

#jp span {
  display:inline-block;
}

#heading {
  color:var(--am-ink);

  font-family:var(--am-serif);
  font-size:21px;

  letter-spacing:.045em;
  overflow-wrap:anywhere;

  max-width:100%;
}

#meaning {
  margin:0;

  min-height:44px;
  max-width:540px;

  color:var(--am-muted);

  font-family:var(--am-serif);
  font-style:italic;
  font-size:17px;
  line-height:1.4;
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

  color:#ffe3a0;

  font-family:var(--am-brush);

  text-shadow:0 0 18px #ffcf65;
}

.am-field-only {
  background:#02040e;
}

.am-field-only #field {
  height:clamp(280px,90vw,420px);
}

@media(max-width:390px) {

  #field {
    height:clamp(265px,85vw,330px);
  }

  #heading {
    font-size:19px;
  }

  #meaning {
    font-size:16px;
  }

}

@media(prefers-reduced-motion:reduce) {

  *,
  *::before,
  *::after {
    transition:none!important;
  }

}

`;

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

  const initial = host.hasAttribute("start")
    ? Number(host.getAttribute("start"))
    : (fieldOnly ? at(26) : 0);

  const end = CORE_DURATION;

  const start = Number.isFinite(initial)
    ? Math.max(0, Math.min(end - 0.01, initial))
    : 0;

  root.innerHTML = `

    <style>${CSS}</style>

    <section class="am-shell${fieldOnly ? " am-field-only" : ""}">

      <div id="scene">

        <div id="field-wrap">

          <canvas
            id="field"
            role="img"
            aria-label="White and indigo Ki enter relationship. Golden Ai descends from Heaven and joins the threefold generative field."
          ></canvas>

          <button
            type="button"
            id="pause"
            aria-label="Pause animation"
            title="Pause animation"
            ${controls ? "" : "hidden"}
          >Ⅱ</button>

        </div>

        <div
          id="identity"
          ${fieldOnly ? "hidden" : ""}
        >

          <div id="jp" lang="ja">気</div>

          <div id="heading">
            Ki — Energy
          </div>

          <p id="meaning">
            Created potential.
          </p>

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
  const c = cv.getContext("2d");

  if (!c) {

    $("meaning").textContent =
      "Canvas is unavailable in this browser.";

    $("pause").hidden = true;

    return () => root.replaceChildren();
  }

  let W = 340;
  let H = 440;

  /* ORIGINAL CELESTIAL BACKGROUND */

  const stars = Array.from(
    { length: 70 },
    (_, i) => ({
      a: i * 2.399963,
      u: random(i + 400),
      v: 0.02 + random(i + 500) * 0.04
    })
  );

  /* ORIGINAL GENERATIVE PARTICLES */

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

  /* =====================================================
     ORIGINAL DRAWING PRIMITIVES
     ===================================================== */

  function glow(x, y, r, color, opacity) {

    if (r < 0.1 || opacity <= 0.001) return;

    const g = c.createRadialGradient(
      x, y, 0, x, y, r
    );

    g.addColorStop(
      0,
      `rgba(${color},${clamp(opacity)})`
    );

    g.addColorStop(
      0.3,
      `rgba(${color},${clamp(opacity * 0.34)})`
    );

    g.addColorStop(
      1,
      `rgba(${color},0)`
    );

    c.fillStyle = g;

    c.fillRect(
      x - r,
      y - r,
      r * 2,
      r * 2
    );
  }

  function dot(x, y, r, color, opacity) {

    if (opacity <= 0.001) return;

    c.beginPath();

    c.arc(
      x, y,
      Math.max(0.1, r),
      0, TAU
    );

    c.fillStyle =
      `rgba(${color},${clamp(opacity)})`;

    c.fill();
  }

  function line(x1, y1, x2, y2, color, width) {

    c.beginPath();

    c.moveTo(x1, y1);
    c.lineTo(x2, y2);

    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";

    c.stroke();
  }

  function glyph(
    value, x, y, size, color,
    opacity = 1,
    blur = 0,
    font = "Georgia, serif"
  ) {

    if (opacity <= 0.001) return;

    c.save();

    c.globalCompositeOperation = "source-over";
    c.globalAlpha = clamp(opacity);

    c.textAlign = "center";
    c.textBaseline = "middle";

    c.font = `${size}px ${font}`;

    c.fillStyle = color;
    c.shadowColor = color;
    c.shadowBlur = blur;

    c.fillText(value, x, y);

    c.restore();
  }

  /* =====================================================
     ORIGINAL DEEP INDIGO COSMIC FIELD
     ===================================================== */

  function drawBackground(X, Y, t) {

    c.globalCompositeOperation = "source-over";

    const bg = c.createRadialGradient(
      X, Y, 0,
      X, Y, Math.max(W, H) * 0.72
    );

    bg.addColorStop(0, "#0e1b46");
    bg.addColorStop(0.56, "#050b21");
    bg.addColorStop(1, "#02040e");

    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    c.globalCompositeOperation = "lighter";

    for (const s of stars) {

      const u =
        ((s.u - t * s.v) % 1 + 1) % 1;

      const r =
        Math.hypot(W, H) * 0.67 *
        Math.pow(u, 1.6);

      const x = X + r * Math.cos(s.a);
      const y = Y + r * Math.sin(s.a);

      line(
        x, y,

        x + (1 + u * 5) * Math.cos(s.a),
        y + (1 + u * 5) * Math.sin(s.a),

        `rgba(${ICE},${Math.sin(u * Math.PI) * 0.14})`,

        0.6
      );
    }
  }

  /* =====================================================
     ORIGINAL HEAVEN–EARTH AXIS
     ===================================================== */

  function drawAxis(X, entrance) {

    if (entrance <= 0.001) return;

    const top = 44;
    const bottom = H - 44;

    const length =
      Math.max(0, bottom - top) * entrance;

    const g = c.createLinearGradient(
      X, top, X, bottom
    );

    g.addColorStop(
      0,
      "rgba(255,205,80,0)"
    );

    g.addColorStop(0.08, "#ffd568");
    g.addColorStop(0.5, "#ffe7a6");
    g.addColorStop(0.92, "#ffd568");

    g.addColorStop(
      1,
      "rgba(255,205,80,0)"
    );

    c.save();

    c.globalCompositeOperation = "lighter";

    c.fillStyle = g;
    c.shadowColor = "#ffc84d";
    c.shadowBlur = 17;

    c.globalAlpha = 0.24;

    c.fillRect(
      X - 3,
      top,
      6,
      length
    );

    c.globalAlpha = 1;

    c.fillRect(
      X - 0.85,
      top,
      1.7,
      length
    );

    c.restore();

    glow(
      X, 58, 18,
      GOLD,
      0.55 * entrance
    );

    dot(
      X, 58, 2.8,
      GOLD,
      entrance
    );

    const earth =
      smooth((entrance - 0.8) / 0.2);

    glow(
      X, H - 58, 18,
      GOLD,
      0.55 * earth
    );

    dot(
      X, H - 58, 2.8,
      GOLD,
      earth
    );

    glyph(
      "天", X, 23, 23,
      "#ffe9ac", entrance, 4
    );

    glyph(
      "HEAVEN", X, 39, 9,
      "#ffe9ac", entrance, 0,
      "Georgia, serif"
    );

    glyph(
      "地", X, H - 20, 23,
      "#ffe9ac", earth, 4
    );

    glyph(
      "EARTH", X, H - 37, 9,
      "#ffe9ac", earth, 0,
      "Georgia, serif"
    );
  }

  /* ORIGINAL DESCENDING AI */

  function drawDescendingAi(X, Y, trans) {

    const opacity =
      trans.descendingOpacity;

    if (opacity <= 0.001) return;

    const y =
      48 + (Y - 48) * trans.descent;

    const size =
      Math.min(43, W * 0.12) *
      (1 - 0.65 * trans.absorption);

    c.globalCompositeOperation = "lighter";

    glow(
      X, y,

      52 * (1 - 0.35 * trans.absorption),

      GOLD,

      0.65 * opacity
    );

    glyph(
      "合", X, y, size,
      "#ffe3a0", opacity, 22
    );
  }

  /* ORIGINAL PEARLESCENT RADIATION */

  function pearlRing(X, Y, R, u, k, opacity, t) {

    const radius =
      R * (1.95 + u * 1.16);

    const fade =
      Math.sin(Math.PI * u) *
      STYLE.radiation * opacity;

    if (fade <= 0.001) return;

    for (let j = 0; j < 96; j++) {

      const a = j / 96 * TAU;
      const b = (j + 1) / 96 * TAU;

      const hue =
        (j / 96 * 360 + t * 6 + k * 65) % 360;

      c.beginPath();

      c.arc(
        X, Y,
        radius,
        a,
        b + 0.009
      );

      c.strokeStyle =
        `hsla(${hue},90%,92%,${fade * 0.8})`;

      c.lineWidth = 1.3;

      c.stroke();
    }
  }

  /* ORIGINAL GOLDEN NUCLEUS */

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

    const pulse =
      0.99 + 0.01 * Math.sin(t * 0.7);

    const radius =
      sphereRadius(R, growth) *
      pulse * formation;

    const transparency =
      1 - 0.88 * smooth(growth * 2);

    c.globalCompositeOperation = "lighter";

    glow(
      X, Y,
      radius * 1.28,
      GOLD,
      (0.22 + growth * 0.14) * opacity
    );

    const sphere = c.createRadialGradient(
      X - radius * 0.23,
      Y - radius * 0.28,
      0,
      X, Y, radius
    );

    sphere.addColorStop(
      0,
      `rgba(255,252,224,${0.98 * transparency * opacity})`
    );

    sphere.addColorStop(
      0.25,
      `rgba(255,237,153,${0.95 * transparency * opacity})`
    );

    sphere.addColorStop(
      0.65,
      `rgba(255,198,48,${0.8 * transparency * opacity})`
    );

    sphere.addColorStop(
      0.88,
      `rgba(255,207,97,${(0.7 * transparency + growth * 0.06) * opacity})`
    );

    sphere.addColorStop(
      0.96,
      `rgba(255,223,143,${(0.6 * transparency + growth * 0.12) * opacity})`
    );

    sphere.addColorStop(
      1,
      `rgba(255,210,103,${0.5 * transparency * (1 - growth) * opacity})`
    );

    c.save();

    c.beginPath();
    c.arc(X, Y, radius, 0, TAU);

    c.fillStyle = sphere;
    c.shadowColor = "#ffd45c";
    c.shadowBlur = 15 + growth * 12;

    c.fill();

    c.restore();

    glow(
      X, Y,

      Math.max(
        R * 0.2,
        radius * 0.65
      ),

      GOLD,

      0.2 * growth * opacity
    );
  }

  /* ORIGINAL GENERATIVE PARTICLE FIELD */

  function drawFruit(X, Y, R, growth, opacity, t) {

    if (opacity <= 0.001) return;

    c.globalCompositeOperation = "lighter";

    for (let i = 0; i < seeds.length; i++) {

      const p = seeds[i];

      const extra = i < 46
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
        R * (
          0.13 +
          u * (2.4 + growth * 0.65)
        );

      const x =
        X + r * Math.cos(a);

      const y =
        Y + r * Math.sin(a) *
        (0.88 + p.depth * 0.12);

      const f =
        Math.pow(Math.sin(u * Math.PI), 0.8) *
        opacity * extra;

      glow(
        x, y,
        4 + p.size * 2,
        GOLD,
        f * 0.25
      );

      dot(
        x, y,
        p.size * (0.7 + u * 0.5),
        GOLD,
        f
      );
    }
  }

  /* =====================================================
     THE LIVING THREEFOLD FIELD

     Original radial plasma geometry.
     Original projection.
     Original rotation.
     Original trails.
     Original coloration.
     ===================================================== */

  function drawLivingField({
    X, Y, t,
    join = 1,
    harmony = 1,
    generativity = 1,
    nucleus = generativity,
    axis = 1,
    growth = 0,
    trans = null,
    third = 0
  }) {

    const R = Math.min(
      W * 0.165,
      H * 0.145
    );

    const angle =
      t * 0.58;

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

    c.globalCompositeOperation = "lighter";

    if (growth > 0.001) {

      drawGoldenSphere(
        X, Y, R,
        growth,
        nucleus,
        t
      );
    }

    if (harmony > 0.001) {

      for (let k = 0; k < 3; k++) {

        pearlRing(
          X, Y,

          R * (1 + growth * 0.14),

          (t * 0.045 + k / 3) % 1,

          k,
          harmony,
          t
        );
      }
    }

    drawAxis(X, axis);

    c.globalCompositeOperation = "lighter";

    const phases = [
      Math.PI / 6 * third,
      Math.PI - Math.PI / 6 * third,
      Math.PI * 1.5
    ];

    const colors = [
      ICE,
      INDIGO,
      GOLD
    ];

    /* ORIGINAL OUTER CIRCUMFERENCE TRAILS */

    for (let i = 0; i < 3; i++) {

      const strength =
        i === 2 ? third : 1;

      if (strength <= 0.001) continue;

      const color =
        colors[i];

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
          angle + phases[i] -
          u * Math.PI *
          (1 - third / 3) *
          STYLE.trails,

          rr
        );

        const size = R * (
          0.035 +
          0.67 * Math.pow(1 - u, 1.15)
        );

        const f =
          Math.pow(1 - u, 0.65) *
          STYLE.trails *
          join *
          strength;

        glow(
          p.x, p.y,
          size * 1.3,
          color,
          f * 0.09
        );

        if (j % 2 === 0) {

          glow(
            p.x, p.y,
            size * 0.65,
            i === 2 ? GOLD : ICE,
            f * 0.028
          );
        }

        if (i !== 2 && generativity > 0) {

          glow(
            p.x, p.y,
            size * 0.85,
            GOLD,
            f * generativity * 0.026
          );
        }
      }
    }

    /* ORIGINAL LUMINOUS KI AND AI CENTERS */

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
      });

    pair.sort(
      (a, b) => a.z - b.z
    );

    for (const p of pair) {

      const r =
        R * p.s;

      const color =
        colors[p.i];

      const f =
        p.strength;

      c.globalCompositeOperation = "lighter";

      glow(
        p.x, p.y,
        r * 1.25,
        color,
        0.25 * f
      );

      glow(
        p.x, p.y,
        r * 0.72,
        color,
        0.29 * f
      );

      glow(
        p.x, p.y,
        r * 0.2,
        p.i === 2 ? GOLD : ICE,
        0.4 * f
      );

      if (p.i !== 2) {

        glow(
          p.x, p.y,
          r * 1.05,
          GOLD,
          generativity * 0.15
        );
      }

      glyph(
        p.i === 2 ? "合" : "気",

        p.x,

        p.y + r * 0.04,

        r * 0.76,

        p.i === 2 ? "#ffe3a0" : "#f1f8ff",

        f,

        12
      );
    }

    /* ORIGINAL GOLDEN GENERATIVE CENTER */

    if (nucleus > 0.001) {

      c.globalCompositeOperation = "lighter";

      glow(
        X, Y,
        R * 0.72,
        GOLD,
        (0.34 + growth * 0.12) * nucleus
      );

      glow(
        X, Y,
        R * 2.15,
        GOLD,
        generativity * 0.095 *
        (0.96 + 0.04 * Math.sin(t * 0.23))
      );

      glow(
        X, Y,
        R * 0.36,
        "255,184,38",
        0.88 * nucleus * (1 - growth * 0.5)
      );

      glow(
        X, Y,
        R * 0.19,
        "255,242,170",
        0.95 * nucleus * (1 - growth * 0.65)
      );

      if (growth <= 0.001) {

        drawGoldenSphere(
          X, Y,
          R,
          0,
          nucleus,
          t,
          trans ? trans.nucleus : 1
        );
      }
    }

    /* ORIGINAL FRUITION */

    if (generativity > 0.001) {

      drawFruit(
        X, Y,
        R,
        growth,
        generativity,
        t
      );
    }

    /* ORIGINAL TRANSFORMATION PULSES */

    if (trans) {

      c.globalCompositeOperation = "lighter";

      glow(
        X, Y,
        R * 1.15,
        GOLD,
        trans.centerPulse * 0.45
      );

      glow(
        X, Y,
        R * 0.4,
        "255,244,195",
        trans.centerPulse * 0.65
      );

      glow(
        X, Y,
        R * 0.8,
        GOLD,
        trans.releasePulse * 0.3
      );

      drawDescendingAi(
        X, Y,
        trans
      );
    }

    c.globalCompositeOperation = "source-over";
  }

  /* =====================================================
     NARRATIVE CONTROLLER
     ===================================================== */

  const jp = $("jp");
  const heading = $("heading");
  const meaning = $("meaning");
  const relay = $("relay");
  const scene = $("scene");
  const pause = $("pause");

  let clock = reduced.matches
    ? at(26)
    : start;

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

  /* RESPONSIVE JAPANESE TITLES */

  function fitTitle(text) {

    jp.style.fontSize = `${Math.min(
      46,

      Math.max(
        19,
        W * 0.12
      ),

      Math.max(
        19,
        (W - 12) /
        Math.max(
          1,
          Array.from(text).length
        )
      )

    )}px`;
  }

  /*
   * Text changes are scheduled explicitly.
   * Captions remain at full opacity and are
   * not repeatedly animated on each frame.
   */

  function setCaption(element, value) {

    if (element.textContent === value) return;

    element.textContent = value;
  }

  function title(j, e, m) {

    if (jp.dataset.key !== j) {

      jp.textContent = j;
      jp.dataset.key = j;
    }

    fitTitle(j);

    setCaption(heading, e);
    setCaption(meaning, m);
  }

  /* =====================================================
     ORIGINAL JAPANESE TITLE TRANSFORMATION

     気結び → 合気結び → 合気産び

     Original relay and Mu transmutation.
     Timing supplied by the expanded choreography.
     ===================================================== */

  function transformTitle(trans, s) {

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

    fitTitle("合気産び");

    const ai = $("ai");

    ai.style.width =
      trans.slot + "em";

    ai.style.opacity =
      trans.landing;

    $("old").style.opacity =
      1 - trans.transmutation;

    $("new").style.opacity =
      trans.transmutation;

    $("ki").style.textShadow =
      `0 0 ${trans.kiPulse * 24}px #ffcf65`;

    /* ORIGINAL VERMILION TRANSMUTATION */

    const mu = $("mu");

    const accent =
      trans.muFocus;

    const red = Math.round(
      lerp(255, 255, accent)
    );

    const green = Math.round(
      lerp(227, 82, accent)
    );

    const blue = Math.round(
      lerp(160, 57, accent)
    );

    const transmuted =
      trans.transmutation > 0.001 ||
      accent > 0.001;

    mu.style.color =
      transmuted
        ? `rgb(${red},${green},${blue})`
        : "var(--am-shu)";

    mu.style.textShadow =
      accent > 0.001

        ? `
          0 0 ${12 * accent}px rgba(255,82,57,${accent}),
          0 0 ${30 * accent}px rgba(185,56,45,${accent * 0.8})
        `

        : trans.finalGold > 0.001

          ? "0 0 5px rgba(255,207,101,.45)"

          : "none";

    mu.style.transform =
      reduced.matches

        ? "none"

        : `scale(${1 + 0.18 * accent})`;

    /* Seven-second reading intervals */

    const caption = captionAt(s);

    setCaption(
      heading,
      caption.heading
    );

    setCaption(
      meaning,
      caption.meaning
    );

    /* ORIGINAL SECOND AI RELAY */

    if (
      trans.relayOpacity > 0.001 &&
      !fieldOnly
    ) {

      const a =
        ai.getBoundingClientRect();

      const sceneRect =
        scene.getBoundingClientRect();

      const x = lerp(
        W / 2,

        a.left -
        sceneRect.left +
        a.width / 2,

        smooth(
          (trans.relay - 0.42) / 0.58
        )
      );

      const y = lerp(
        H * 0.48,

        a.top -
        sceneRect.top +
        a.height / 2,

        trans.relay
      );

      relay.style.fontSize = lerp(

        Math.min(
          43,
          W * 0.12
        ),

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

  /* =====================================================
     MAIN RENDER FUNCTION
     ===================================================== */

  function draw() {

    if (disposed) return;

    const t =
      renderTime * STYLE.speed;

    const X = W / 2;
    const Y = H * 0.48;

    const s = clock;

    drawBackground(X, Y, t);

    relay.style.opacity = 0;

    /*
     * Only the canvas presentation fades during
     * the loop boundary. Drawing geometry is intact.
     */

    const entrance = movement(s, 0);

    const exit =
      1 - movement(s, 27);

    cv.style.opacity =
      reduced.matches
        ? 1
        : entrance * exit;

    /* =========================================
       気 AND 気結び
       ========================================= */

    if (s < at(4)) {

      drawLivingField({
        X, Y, t,

        join: movement(s, 2),

        harmony: 0,
        generativity: 0,
        axis: 0
      });

      if (s < at(3)) {

        title(
          STAGES[0].jp,
          STAGES[0].heading,
          STAGES[0].meaning
        );

      } else {

        title(
          STAGES[1].jp,
          STAGES[1].heading,
          STAGES[1].meaning
        );

      }

    }

    /* =========================================
       合気産び — EXPANDED CHOREOGRAPHY
       ========================================= */

    else if (s < at(23)) {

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

      transformTitle(
        trans,
        s
      );
    }

    /* =========================================
       COMPLETED AIKI MUSUBI AND SEITO-RYU
       ========================================= */

    else {

      const growth =
        movement(s, 24);

      drawLivingField({
        X, Y, t,

        join: 1,
        harmony: 1,
        generativity: 1,
        nucleus: 1,
        axis: 1,
        third: 1,

        growth
      });

      if (s < at(25)) {

        title(
          STAGES[2].jp,
          STAGES[2].heading,
          STAGES[2].meaning
        );

      } else {

        title(
          STAGES[3].jp,
          STAGES[3].heading,
          STAGES[3].meaning
        );

      }
    }

    const pauseLabel =
      paused
        ? "Resume animation"
        : "Pause animation";

    const pauseSymbol =
      paused ? "▶" : "Ⅱ";

    if (pause.textContent !== pauseSymbol) {

      pause.textContent =
        pauseSymbol;

      pause.setAttribute(
        "aria-label",
        pauseLabel
      );

      pause.title =
        pauseLabel;
    }
  }

  /* =====================================================
     RESPONSIVE CANVAS

     Original canvas dimensions and pixel ratio.
     ===================================================== */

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

    cv.width =
      Math.round(W * d);

    cv.height =
      Math.round(H * d);

    c.setTransform(
      d, 0,
      0, d,
      0, 0
    );

    draw();
  }

  /* =====================================================
     CONTINUOUS PLAYBACK

     Animation is entirely local.

     No reloads.
     No repeated downloads.
     No external media stream.

     Slower devices do not skip narrative beats.
     ===================================================== */

  function canAnimate() {

    return (
      !disposed &&
      !paused &&
      visible &&
      !document.hidden
    );
  }

  function stopAnimation() {

    if (frame) {

      cancelAnimationFrame(frame);
      frame = 0;
    }

    previous = 0;
    lastDraw = 0;
  }

  function scheduleAnimation() {

    if (
      frame ||
      !canAnimate()
    ) return;

    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {

    if (canAnimate()) {

      scheduleAnimation();

    } else {

      stopAnimation();

    }
  }

  function tick(now) {

    frame = 0;

    if (!canAnimate()) {

      previous = 0;
      return;
    }

    const dt = previous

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

    /*
     * Loop boundary.
     *
     * Beat 27 has already faded the field out.
     * Beat 00 gently fades in the original Ki.
     */

    if (clock >= end) {

      clock = clock % end;

      renderTime = clock;
    }

    /*
     * Retain approximately 30 frames per second.
     */

    if (now - lastDraw >= 30) {

      draw();

      lastDraw = now;
    }

    scheduleAnimation();
  }

  /* =====================================================
     MINIMAL PAUSE CONTROL
     ===================================================== */

  pause.onclick = () => {

    paused = !paused;

    draw();

    updatePlayback();
  };

  /* =====================================================
     REDUCED MOTION ACCESSIBILITY
     ===================================================== */

  const onMotion = () => {

    if (reduced.matches) {

      paused = true;

      clock = at(26);
      renderTime = clock;

      draw();

    }

    updatePlayback();
  };

  reduced.addEventListener?.(
    "change",
    onMotion
  );

  /* =====================================================
     RESPONSIVE AND VISIBILITY MANAGEMENT
     ===================================================== */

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

  const onVisibility = () => {

    updatePlayback();

  };

  document.addEventListener(
    "visibilitychange",
    onVisibility
  );

  window.addEventListener(
    "resize",
    resize
  );

  resize();

  updatePlayback();

  /* =====================================================
     COMPONENT CLEANUP
     ===================================================== */

  return () => {

    disposed = true;

    stopAnimation();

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
    name,
    oldValue,
    newValue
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

/* END OF COMPLETE VERSION 1.2 SOURCE */