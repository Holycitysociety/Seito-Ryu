
/* =====================================================
   SEITO — SHARED AIKI MUSUBI VISUALIZATION
   Version 1.1

   気 → 気結び → 合気産び → 気後援
   → 実結び / 実産び → 聖都

   Narrative navigation above the visualization.
   No separate Minori stage.

   Native web component.
   Independent of React, Thirdweb and authentication.

   40-second core narrative.
   5 seconds per institutional manifestation.
   ===================================================== */

import {
  MANIFESTATIONS,
  FRUIT_ORDER,
  FRUIT_CAPTION
} from "./manifestations.js";

const CSS_URL = new URL(
  "./aiki-musubi.css",
  import.meta.url
).href;

const CORE_DURATION = 40;
const FRUIT_DURATION = 5;

const TAU = Math.PI * 2;


/* =====================================================
   APPROVED RADIAL PLASMA SETTINGS
   ===================================================== */

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1,
  patronCount: 144,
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
    Math.sin(i * 127.1 + 311.7) *
    43758.5453;

  return n - Math.floor(n);
};


/* =====================================================
   NARRATIVE STAGES
   ===================================================== */

export const STAGES = [
  {
    jp: "気",
    en: "KI — ENERGY",
    meaning: "Created potential.",
    duration: 5
  },
  {
    jp: "気結び",
    en: "KI MUSUBI",
    meaning: "Energies enter into relationship.",
    duration: 6
  },
  {
    jp: "合気産び",
    en: "AIKI MUSUBI",
    meaning:
      "Harmonized energies spontaneously generate.",
    duration: 14
  },
  {
    jp: "気後援",
    en: "KI KŌEN",
    meaning:
      "Ki Kōen nourish the generative works of Aiki Musubi.",
    duration: 15
  }
];


/* =====================================================
   HEAVEN → NUCLEUS → THREEFOLD ROTATION
   ===================================================== */

const CHOREOGRAPHY = {
  descentEnd: 3,
  sphereFormEnd: 4.2,
  relayBirthStart: 4.45,
  relayStart: 4.7,
  relayEnd: 6.65,
  landingEnd: 6.9,
  kiPulseStart: 6.9,
  muFocusStart: 7.35,
  transmutationStart: 7.8,
  transmutationEnd: 10.1,
  settledEnd: 11
};

function transformation(elapsed) {

  const C = CHOREOGRAPHY;

  const descent = smooth(
    elapsed / C.descentEnd
  );

  const nucleus = smooth(
    (elapsed - C.descentEnd) /
    (C.sphereFormEnd - C.descentEnd)
  );

  const absorption = smooth(
    (elapsed - C.descentEnd) / 0.65
  );

  const relayBirth = smooth(
    (elapsed - C.relayBirthStart) /
    (C.relayStart - C.relayBirthStart)
  );

  const relay = smooth(
    (elapsed - C.relayStart) /
    (C.relayEnd - C.relayStart)
  );

  const landing = smooth(
    (elapsed - C.relayEnd) /
    (C.landingEnd - C.relayEnd)
  );

  return {

    descent,
    nucleus,
    absorption,
    relayBirth,
    relay,
    landing,

    slot: smooth((elapsed - 5.5) / 1.1),

    kiPulse:
      smooth(
        (elapsed - C.kiPulseStart) / 0.3
      ) *
      (
        1 -
        smooth((elapsed - 7.35) / 0.45)
      ),

    muFocus:
      smooth(
        (elapsed - C.muFocusStart) / 0.45
      ) *
      (
        1 -
        smooth(
          (elapsed - C.transmutationEnd) / 0.9
        )
      ),

    transmutation: smooth(
      (elapsed - C.transmutationStart) /
      (
        C.transmutationEnd -
        C.transmutationStart
      )
    ),

    finalGold: smooth(
      (elapsed - C.transmutationEnd) /
      (C.settledEnd - C.transmutationEnd)
    ),

    generativity:
      smooth((elapsed - 8.2) / 2.4),

    centerPulse:
      smooth((elapsed - 3) / 0.55) *
      (1 - smooth((elapsed - 4.2) / 0.6)),

    releasePulse:
      smooth((elapsed - 4.4) / 0.3) *
      (1 - smooth((elapsed - 4.7) / 0.55)),

    harmony:
      smooth((elapsed - 4.3) / 2.8),

    third:
      smooth((elapsed - 4.3) / 2.8),

    axis:
      smooth(elapsed / 4.2),

    descendingOpacity:
      smooth(elapsed / 0.35) *
      (1 - absorption),

    relayOpacity:
      relayBirth * (1 - landing)

  };

}


/* =====================================================
   COLLECTIVE KI — SYMBOLIC PATRON PARTICIPATION
   ===================================================== */

const PATRONS = Array.from(
  { length: STYLE.patronCount },

  (_, i) => ({

    start:
      Math.floor(i / 3) * 0.19 +
      random(i + 10) * 0.24,

    duration:
      2 + random(i + 30) * 1.6,

    angle:
      random(i + 50) * TAU,

    radius:
      0.54 + random(i + 70) * 0.19,

    depth:
      (random(i + 90) - 0.5) * 1.3,

    bend:
      (0.35 + random(i + 110) * 0.9) *
      (i % 2 === 0 ? 1 : -1),

    size:
      1.3 + random(i + 130) * 1.5,

    side: i % 2,

    symbol: i % 3 === 0

  })
);

const COLLECTIVE = {
  entryDelay: 0.6,
  manifestationStart: 0.82,
  manifestationEnd: 0.97
};

const EPILOGUE = {
  duration: 5,
  start: 15,
  revealDuration: 2.4
};

function collectivePhase(
  elapsed,
  reduced = false,
  hasEpilogue = false
) {

  const patronElapsed =
    elapsed - COLLECTIVE.entryDelay;

  let absorbed = 0;

  for (const p of PATRONS) {

    absorbed += smooth(
      (
        patronElapsed -
        p.start -
        p.duration
      ) / 0.35
    );

  }

  const growth = reduced
    ? 1
    : clamp(absorbed / PATRONS.length);

  const emergence = smooth(
    (growth - COLLECTIVE.manifestationStart) /
    (
      COLLECTIVE.manifestationEnd -
      COLLECTIVE.manifestationStart
    )
  );

  const institution =
    hasEpilogue && emergence >= 1
      ? (
          reduced
            ? 1
            : smooth(
                (elapsed - EPILOGUE.start) /
                EPILOGUE.revealDuration
              )
        )
      : 0;

  return {

    patronElapsed,
    absorbed,
    growth,
    emergence,
    institution,

    koenReveal: reduced
      ? 1
      : smooth(
          elapsed / COLLECTIVE.entryDelay
        ),

    manifestationPulse:
      Math.sin(emergence * Math.PI),

    fulfillment:
      smooth((growth - 0.97) / 0.03)

  };

}


/* =====================================================
   WEB COMPONENT INITIALIZATION
   ===================================================== */

function mountVisualization(host) {

  const root =
    host.shadowRoot ||
    host.attachShadow({ mode: "open" });

  const requested =
    host.getAttribute("manifestation") ||
    "cycle";

  const manifestation =
    requested === "cycle" ||
    Object.hasOwn(MANIFESTATIONS, requested)
      ? requested
      : "seito";

  const fieldOnly =
    host.getAttribute("mode") === "field";

  const fixed =
    manifestation !== "cycle";

  const keys = fixed
    ? [manifestation]
    : FRUIT_ORDER;

  const end = fieldOnly
    ? CORE_DURATION
    : CORE_DURATION + (
        fixed && manifestation === "seito"
          ? 0
          : keys.length * FRUIT_DURATION
      );

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const initial = host.hasAttribute("start")
    ? Number(host.getAttribute("start"))
    : (fieldOnly ? 25 : 0);

  const start = Number.isFinite(initial)
    ? Math.max(
        0,
        Math.min(end - 0.01, initial)
      )
    : 0;

  const controls =
    host.getAttribute("controls") !== "false" &&
    !fieldOnly;


/* =====================================================
   COMPONENT MARKUP

   Narrative navigation now appears ABOVE the visual.
   Playback controls remain below.
   ===================================================== */

  root.innerHTML = `

    <link rel="stylesheet" href="${CSS_URL}">

    <section class="am-shell${fieldOnly ? " am-field-only" : ""}">

      <nav
        class="am-stages"
        aria-label="Aiki Musubi narrative stages"
        ${controls ? "" : "hidden"}
      >

        ${[
          [0, "気", "Ki"],
          [5, "気結び", "Ki musubi"],
          [11, "合気産び", "Aiki Musubi"],
          [25, "気後援", "Ki Kōen"]
        ].map(([t, jp, en]) => `

          <button
            type="button"
            data-t="${t}"
            aria-pressed="false"
          >

            <b lang="ja">${jp}</b>

            <small>${en}</small>

          </button>

        `).join("")}

      </nav>


      <div id="scene">

        <canvas
          id="field"
          role="img"
          aria-label="White and indigo Ki join in rotation; golden Ai descends, joins their circulation, and the threefold field generates golden fruit."
        ></canvas>

        <div
          id="identity"
          ${fieldOnly ? "hidden" : ""}
        >

          <div id="jp" lang="ja">
            気
          </div>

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


      <div
        class="am-controls"
        ${controls ? "" : "hidden"}
      >

        <div class="am-play">

          <button type="button" id="pause">
            Ⅱ Pause
          </button>

          <button type="button" id="replay">
            ↻ Replay
          </button>

          <button
            type="button"
            id="fruit"
            ${fixed ? "hidden" : ""}
          >
            Next fruit ›
          </button>

        </div>

        <input
          id="scrub"
          type="range"
          min="0"
          max="${end - 0.01}"
          step="0.01"
          value="0"
          aria-label="Animation timeline"
        >

        <div
          id="time"
          class="am-time"
        ></div>

      </div>


      <p
        class="am-foot"
        ${controls ? "" : "hidden"}
      >
        Illustrative visualization · Patron particles are symbolic.
      </p>

    </section>

  `;

  const $ = id =>
    root.getElementById(id);

  const cv = $("field");

  const c = cv.getContext("2d");

  if (!c) {

    $("meaning").textContent =
      "Canvas is unavailable in this browser.";

    return () => {};

  }

  let W = 340;
  let H = 440;


/* =====================================================
   CELESTIAL BACKGROUND AND GOLDEN FRUIT
   ===================================================== */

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


/* =====================================================
   DRAWING PRIMITIVES
   ===================================================== */

  function glow(
    x,
    y,
    r,
    color,
    opacity
  ) {

    if (
      r < 0.1 ||
      opacity <= 0.001
    ) return;

    const g = c.createRadialGradient(
      x, y, 0,
      x, y, r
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


  function dot(
    x,
    y,
    r,
    color,
    opacity
  ) {

    if (opacity <= 0.001) return;

    c.beginPath();

    c.arc(
      x,
      y,
      Math.max(0.1, r),
      0,
      TAU
    );

    c.fillStyle =
      `rgba(${color},${clamp(opacity)})`;

    c.fill();

  }


  function line(
    x1,
    y1,
    x2,
    y2,
    color,
    width
  ) {

    c.beginPath();

    c.moveTo(x1, y1);
    c.lineTo(x2, y2);

    c.strokeStyle = color;

    c.lineWidth = width;

    c.lineCap = "round";

    c.stroke();

  }


  function glyph(
    value,
    x,
    y,
    size,
    color,
    opacity = 1,
    blur = 0,
    font = "Georgia, serif"
  ) {

    if (opacity <= 0.001) return;

    c.save();

    c.globalCompositeOperation =
      "source-over";

    c.globalAlpha =
      clamp(opacity);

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
   DEEP INDIGO COSMIC FIELD
   ===================================================== */

  function drawBackground(X, Y, t) {

    c.globalCompositeOperation =
      "source-over";

    const bg = c.createRadialGradient(

      X, Y, 0,

      X, Y,
      Math.max(W, H) * 0.72

    );

    bg.addColorStop(0, "#0e1b46");

    bg.addColorStop(0.56, "#050b21");

    bg.addColorStop(1, "#02040e");

    c.fillStyle = bg;

    c.fillRect(0, 0, W, H);

    c.globalCompositeOperation =
      "lighter";

    for (const s of stars) {

      const u =
        ((s.u - t * s.v) % 1 + 1) % 1;

      const r =
        Math.hypot(W, H) *
        0.67 *
        Math.pow(u, 1.6);

      const x =
        X + r * Math.cos(s.a);

      const y =
        Y + r * Math.sin(s.a);

      line(

        x,

        y,

        x + (1 + u * 5) * Math.cos(s.a),

        y + (1 + u * 5) * Math.sin(s.a),

        `rgba(${ICE},${Math.sin(u * Math.PI) * 0.14})`,

        0.6

      );

    }

  }


/* =====================================================
   HEAVEN–EARTH AXIS
   ===================================================== */

  function drawAxis(X, entrance) {

    if (entrance <= 0.001) return;

    const top = 44;

    const bottom = H - 44;

    const length =
      Math.max(0, bottom - top) *
      entrance;

    const g = c.createLinearGradient(
      X, top,
      X, bottom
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

    c.globalCompositeOperation =
      "lighter";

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
      X,
      58,
      18,
      GOLD,
      0.55 * entrance
    );

    dot(
      X,
      58,
      2.8,
      GOLD,
      entrance
    );

    const earth =
      smooth((entrance - 0.8) / 0.2);

    glow(
      X,
      H - 58,
      18,
      GOLD,
      0.55 * earth
    );

    dot(
      X,
      H - 58,
      2.8,
      GOLD,
      earth
    );

    glyph(
      "天",
      X,
      23,
      23,
      "#ffe9ac",
      entrance,
      4
    );

    glyph(
      "HEAVEN",
      X,
      39,
      9,
      "#ffe9ac",
      entrance,
      0,
      "Arial, sans-serif"
    );

    glyph(
      "地",
      X,
      H - 20,
      23,
      "#ffe9ac",
      earth,
      4
    );

    glyph(
      "EARTH",
      X,
      H - 37,
      9,
      "#ffe9ac",
      earth,
      0,
      "Arial, sans-serif"
    );

  }


/* =====================================================
   DESCENDING AI — 合
   ===================================================== */

  function drawDescendingAi(
    X,
    Y,
    trans
  ) {

    const opacity =
      trans.descendingOpacity;

    if (opacity <= 0.001) return;

    const y =
      48 + (Y - 48) * trans.descent;

    const size =
      Math.min(43, W * 0.12) *
      (1 - 0.65 * trans.absorption);

    c.globalCompositeOperation =
      "lighter";

    glow(

      X,

      y,

      52 * (
        1 - 0.35 * trans.absorption
      ),

      GOLD,

      0.65 * opacity

    );

    glyph(

      "合",

      X,

      y,

      size,

      "#ffe3a0",

      opacity,

      22

    );

  }


/* =====================================================
   PEARLESCENT RADIATION
   ===================================================== */

  function pearlRing(
    X,
    Y,
    R,
    u,
    k,
    opacity,
    t
  ) {

    const radius =
      R * (1.95 + u * 1.16);

    const fade =
      Math.sin(Math.PI * u) *
      STYLE.radiation *
      opacity;

    if (fade <= 0.001) return;

    for (let j = 0; j < 96; j++) {

      const a = j / 96 * TAU;

      const b = (j + 1) / 96 * TAU;

      const hue =
        (
          j / 96 * 360 +
          t * 6 +
          k * 65
        ) % 360;

      c.beginPath();

      c.arc(
        X,
        Y,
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


/* =====================================================
   GENERATIVE GOLDEN NUCLEUS
   ===================================================== */

  function sphereRadius(R, growth) {

    return R * (

      0.15 +

      (
        STYLE.sphereFinalRadius - 0.15
      ) * growth

    );

  }


  function drawGoldenSphere(
    X,
    Y,
    R,
    growth,
    opacity,
    t,
    formation = 1
  ) {

    if (
      opacity <= 0.001 ||
      formation <= 0.001
    ) return;

    const pulse =
      0.99 +
      0.01 * Math.sin(t * 0.7);

    const radius =
      sphereRadius(R, growth) *
      pulse *
      formation;

    const transparency =
      1 - 0.88 * smooth(growth * 2);

    c.globalCompositeOperation =
      "lighter";

    glow(

      X,

      Y,

      radius * 1.28,

      GOLD,

      (0.22 + growth * 0.14) *
      opacity

    );

    const sphere = c.createRadialGradient(

      X - radius * 0.23,

      Y - radius * 0.28,

      0,

      X,

      Y,

      radius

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

    c.arc(
      X,
      Y,
      radius,
      0,
      TAU
    );

    c.fillStyle = sphere;

    c.shadowColor = "#ffd45c";

    c.shadowBlur =
      15 + growth * 12;

    c.fill();

    c.restore();

    glow(

      X,

      Y,

      Math.max(
        R * 0.2,
        radius * 0.65
      ),

      GOLD,

      0.2 * growth * opacity

    );

  }


/* =====================================================
   INCOMING PATRON KI
   ===================================================== */

  function drawPatrons(
    X,
    Y,
    R,
    elapsed
  ) {

    const active = [];

    for (const p of PATRONS) {

      const u =
        (elapsed - p.start) / p.duration;

      if (u < 0 || u >= 1) continue;

      function position(v) {

        const f = smooth(v);

        const outer =
          Math.min(W, H) * p.radius;

        const r =
          outer * (1 - f);

        const a =
          p.angle +
          p.bend * f +
          0.35 * f * f;

        const z =
          R * p.depth * (1 - f);

        const s =
          520 / (520 - z);

        return {

          x:
            X + r * Math.cos(a) * s,

          y:
            Y + (
              r * Math.sin(a) * 0.94 -
              z * 0.23
            ) * s,

          z,

          s

        };

      }

      active.push({

        patron: p,

        u,

        point: position(u),

        position

      });

    }

    active.sort(
      (a, b) => a.point.z - b.point.z
    );

    for (const item of active) {

      const {

        patron: p,

        u,

        point: q,

        position

      } = item;

      const color =
        p.side ? INDIGO : ICE;

      const fade =
        clamp(u * 7) *
        smooth((1 - u) * 7);

      const size =
        p.size * q.s;

      c.globalCompositeOperation =
        "lighter";

      for (let j = 6; j >= 1; j--) {

        const v =
          u - j * 0.016;

        if (v <= 0) continue;

        const old = position(v);

        glow(

          old.x,

          old.y,

          size * (2 - j * 0.13),

          color,

          fade * 0.12 * (1 - j / 7)

        );

      }

      glow(

        q.x,

        q.y,

        size * 4.5,

        color,

        fade * 0.65

      );

      if (p.symbol) {

        glyph(

          "気",

          q.x,

          q.y,

          size * 4,

          "#f1f8ff",

          fade,

          6

        );

      } else {

        dot(

          q.x,

          q.y,

          size * 0.7,

          color,

          fade

        );

        dot(

          q.x,

          q.y,

          size * 0.23,

          ICE,

          fade

        );

      }

    }

    for (const p of PATRONS) {

      const age =
        elapsed -
        p.start -
        p.duration;

      if (age < 0 || age > 0.3) continue;

      glow(

        X,

        Y,

        R * 0.65,

        GOLD,

        Math.sin(
          age / 0.3 * Math.PI
        ) * 0.08

      );

    }

  }


/* =====================================================
   GOLDEN FRUIT
   ===================================================== */

  function drawFruit(
    X,
    Y,
    R,
    growth,
    opacity,
    t
  ) {

    if (opacity <= 0.001) return;

    c.globalCompositeOperation =
      "lighter";

    for (let i = 0; i < seeds.length; i++) {

      const p = seeds[i];

      const extra = i < 46

        ? 1

        : smooth(

            growth * 2 -

            (i - 46) /
            (seeds.length - 46)

          );

      const u =
        (t * p.v + p.p) % 1;

      const a =
        p.a +
        u * 0.65 +
        t * 0.02;

      const r = R * (

        0.13 +

        u * (2.4 + growth * 0.65)

      );

      const x =
        X + r * Math.cos(a);

      const y =
        Y +
        r * Math.sin(a) *
        (0.88 + p.depth * 0.12);

      const f =
        Math.pow(
          Math.sin(u * Math.PI),
          0.8
        ) *
        opacity *
        extra;

      glow(

        x,

        y,

        4 + p.size * 2,

        GOLD,

        f * 0.25

      );

      dot(

        x,

        y,

        p.size * (0.7 + u * 0.5),

        GOLD,

        f

      );

    }

  }


/* =====================================================
   THE LIVING THREEFOLD FIELD

   Two Ki principles enter relationship.
   Ai descends and forms the nucleus.
   Ai joins their action.
   Threefold harmony becomes generative.
   ===================================================== */

  function drawLivingField({

    X,

    Y,

    t,

    join = 1,

    harmony = 1,

    generativity = 1,

    nucleus = generativity,

    axis = 1,

    growth = 0,

    patronElapsed = -1,

    reduced = false,

    trans = null,

    collective = null,

    third = 0

  }) {

    const R = Math.min(

      W * 0.165,

      H * 0.145

    );

    const angle = t * 0.58;

    const tilt =
      1.13 +
      0.08 * Math.sin(t * 0.05);

    const orbit =
      R * (1.6 - 0.6 * harmony);

    function project(
      a,
      r = orbit
    ) {

      const z =
        r *
        Math.sin(a) *
        Math.cos(tilt);

      const s =
        520 / (520 - z);

      return {

        x:
          X +
          r * Math.cos(a) * s,

        y:
          Y +
          r * Math.sin(a) *
          Math.sin(tilt) * s,

        z,

        s

      };

    }

    c.globalCompositeOperation =
      "lighter";

    if (growth > 0.001) {

      drawGoldenSphere(

        X,

        Y,

        R,

        growth,

        nucleus,

        t

      );

    }

    if (harmony > 0.001) {

      for (let k = 0; k < 3; k++) {

        pearlRing(

          X,

          Y,

          R * (1 + growth * 0.14),

          (t * 0.045 + k / 3) % 1,

          k,

          harmony,

          t

        );

      }

    }

    drawAxis(X, axis);

    c.globalCompositeOperation =
      "lighter";


    /* =========================================
       THREEFOLD GEOMETRY

       Original separation: 180 degrees.
       Final separation: 120 degrees.
       ========================================= */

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


    /* =========================================
       OUTER CIRCUMFERENCE TRAILS
       ========================================= */

    for (let i = 0; i < 3; i++) {

      const strength =
        i === 2 ? third : 1;

      if (strength <= 0.001) continue;

      const color = colors[i];

      const radius =
        i === 2
          ? orbit * third
          : orbit;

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

        const size = R * (

          0.035 +

          0.67 *
          Math.pow(1 - u, 1.15)

        );

        const f =
          Math.pow(1 - u, 0.65) *
          STYLE.trails *
          join *
          strength;

        glow(

          p.x,

          p.y,

          size * 1.3,

          color,

          f * 0.09

        );

        if (j % 2 === 0) {

          glow(

            p.x,

            p.y,

            size * 0.65,

            i === 2 ? GOLD : ICE,

            f * 0.028

          );

        }

        if (
          i !== 2 &&
          generativity > 0
        ) {

          glow(

            p.x,

            p.y,

            size * 0.85,

            GOLD,

            f * generativity * 0.026

          );

        }

      }

    }


    /* =========================================
       LUMINOUS KI AND AI CENTERS
       ========================================= */

    const pair = [0, 1, 2]

      .filter(
        i => i !== 2 || third > 0.001
      )

      .map(i => {

        const p = project(

          angle + phases[i],

          i === 2
            ? orbit * third
            : orbit

        );

        if (i === 2) {

          return {

            ...p,

            i,

            strength: third

          };

        }

        const fx =
          X +
          (i ? 1 : -1) * R * 1.2 +
          Math.sin(t * 0.2 + i) * 8;

        const fy =
          Y +
          (i ? -1 : 1) * R * 0.8 +
          Math.cos(t * 0.2 + i) * 8;

        return {

          x:
            fx + (p.x - fx) * join,

          y:
            fy + (p.y - fy) * join,

          z:
            p.z * join,

          s:
            1 + (p.s - 1) * join,

          i,

          strength: 1

        };

      });

    pair.sort(
      (a, b) => a.z - b.z
    );

    for (const p of pair) {

      const r = R * p.s;

      const color = colors[p.i];

      const f = p.strength;

      c.globalCompositeOperation =
        "lighter";

      glow(

        p.x,

        p.y,

        r * 1.25,

        color,

        0.25 * f

      );

      glow(

        p.x,

        p.y,

        r * 0.72,

        color,

        0.29 * f

      );

      glow(

        p.x,

        p.y,

        r * 0.2,

        p.i === 2 ? GOLD : ICE,

        0.4 * f

      );

      if (p.i !== 2) {

        glow(

          p.x,

          p.y,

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

        p.i === 2
          ? "#ffe3a0"
          : "#f1f8ff",

        f,

        12

      );

    }


    /* =========================================
       KI KŌEN PARTICIPATION
       ========================================= */

    if (
      patronElapsed >= 0 &&
      !reduced
    ) {

      drawPatrons(

        X,

        Y,

        R,

        patronElapsed

      );

    }


    /* =========================================
       THE GOLDEN GENERATIVE CENTER
       ========================================= */

    if (nucleus > 0.001) {

      c.globalCompositeOperation =
        "lighter";

      glow(

        X,

        Y,

        R * 0.72,

        GOLD,

        (0.34 + growth * 0.12) *
        nucleus

      );

      glow(

        X,

        Y,

        R * 2.15,

        GOLD,

        generativity * 0.095 *
        (
          0.96 +
          0.04 * Math.sin(t * 0.23)
        )

      );

      glow(

        X,

        Y,

        R * 0.36,

        "255,184,38",

        0.88 *
        nucleus *
        (1 - growth * 0.5)

      );

      glow(

        X,

        Y,

        R * 0.19,

        "255,242,170",

        0.95 *
        nucleus *
        (1 - growth * 0.65)

      );

      if (growth <= 0.001) {

        drawGoldenSphere(

          X,

          Y,

          R,

          0,

          nucleus,

          t,

          trans ? trans.nucleus : 1

        );

      }

    }


    /* =========================================
       FRUITION
       ========================================= */

    if (generativity > 0.001) {

      drawFruit(

        X,

        Y,

        R,

        growth,

        generativity,

        t

      );

    }


    /* =========================================
       TRANSFORMATION PULSES
       ========================================= */

    if (trans) {

      c.globalCompositeOperation =
        "lighter";

      glow(

        X,

        Y,

        R * 1.15,

        GOLD,

        trans.centerPulse * 0.45

      );

      glow(

        X,

        Y,

        R * 0.4,

        "255,244,195",

        trans.centerPulse * 0.65

      );

      glow(

        X,

        Y,

        R * 0.8,

        GOLD,

        trans.releasePulse * 0.3

      );

      drawDescendingAi(X, Y, trans);

    }

    if (

      collective &&

      collective.manifestationPulse > 0.001

    ) {

      c.globalCompositeOperation =
        "lighter";

      const radius =
        sphereRadius(R, growth);

      const pulse =
        collective.manifestationPulse;

      glow(

        X,

        Y,

        radius * 1.15,

        GOLD,

        pulse * 0.14

      );

      glow(

        X,

        Y,

        radius * 0.72,

        "255,238,170",

        pulse * 0.07

      );

    }

    c.globalCompositeOperation =
      "source-over";

  }


/* =====================================================
   NARRATIVE CONTROLLER
   ===================================================== */

  const jp = $("jp");

  const heading = $("heading");

  const meaning = $("meaning");

  const relay = $("relay");

  const scene = $("scene");

  const scrub = $("scrub");

  const pause = $("pause");

  const buttons = [

    ...root.querySelectorAll("[data-t]")

  ];

  let clock = reduced.matches

    ? (

        fieldOnly

          ? 39.99

          : Math.max(start, 22)

      )

    : start;

  let renderTime = clock;

  let previous = 0;

  let frame = 0;

  let lastDraw = 0;

  let paused =

    reduced.matches ||

    host.getAttribute("autoplay") === "false";

  let visible = true;

  let disposed = false;


/* =====================================================
   RESPONSIVE JAPANESE TITLES
   ===================================================== */

  function fitTitle(text) {

    jp.style.fontSize = `${Math.min(

      46,

      Math.max(19, W * 0.12),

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


  function title(j, e, m) {

    if (jp.dataset.key !== j) {

      jp.textContent = j;

      jp.dataset.key = j;

    }

    fitTitle(j);

    if (heading.textContent !== e) {

      heading.textContent = e;

    }

    if (meaning.textContent !== m) {

      meaning.textContent = m;

    }

  }


/* =====================================================
   TITLE TRANSFORMATION

   気結び → 合気結び → 合気産び
   ===================================================== */

  function transformTitle(trans, e) {

    if (
      jp.dataset.key !== "transform"
    ) {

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

    $("mu").style.textShadow =
      `0 0 ${trans.muFocus * 22}px #ffca65`;

    const h = e < 4.3

      ? "Ki musubi"

      : e < 7.8

        ? "Ai joins the action"

        : "Aiki Musubi";

    const m = e < 3

      ? "Ai descends from Heaven."

      : e < 4.3

        ? "Ai enters the center."

        : e < 7.8

          ? "Harmony arises through participation."

          : e < 11

            ? "Through their union, the whole field becomes generative."

            : "Harmonized energies spontaneously generate.";

    if (heading.textContent !== h) {

      heading.textContent = h;

    }

    if (meaning.textContent !== m) {

      meaning.textContent = m;

    }


    /* =========================================
       SECOND AI RELAY INTO THE TITLE
       ========================================= */

    if (trans.relayOpacity > 0.001) {

      const a =
        ai.getBoundingClientRect();

      const s =
        scene.getBoundingClientRect();

      const x = lerp(

        W / 2,

        a.left -
        s.left +
        a.width / 2,

        smooth(
          (trans.relay - 0.42) / 0.58
        )

      );

      const y = lerp(

        H * 0.48,

        a.top -
        s.top +
        a.height / 2,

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


/* =====================================================
   LIVING MANIFESTATIONS
   ===================================================== */

  function showFruit(key, e) {

    const f = MANIFESTATIONS[key];

    if (

      f.jp.startsWith("聖都") &&

      f.jp !== "聖都" &&

      e < 2.4

    ) {

      const count = 2 + Math.floor(

        (Array.from(f.jp).length - 2) *

        smooth(e / 2.4)

      );

      title(

        Array.from(f.jp)
          .slice(0, count)
          .join(""),

        count === Array.from(f.jp).length

          ? f.en

          : MANIFESTATIONS.seito.en,

        FRUIT_CAPTION

      );

    } else {

      title(

        f.jp,

        f.en,

        FRUIT_CAPTION

      );

    }

  }


/* =====================================================
   MAIN RENDER FUNCTION
   ===================================================== */

  function draw() {

    const t =
      renderTime * STYLE.speed;

    const X = W / 2;

    const Y = H * 0.48;

    const s = clock;

    drawBackground(X, Y, t);

    relay.style.opacity = 0;

    let active = 0;


    /* =========================================
       01 — 気
       CREATED POTENTIAL
       ========================================= */

    if (s < 5) {

      drawLivingField({

        X,

        Y,

        t,

        join: 0,

        harmony: 0,

        generativity: 0,

        axis: 0

      });

      title(

        "気",

        "Ki — Energy",

        "Created potential."

      );

    }


    /* =========================================
       02 — 気結び
       RELATIONSHIP
       ========================================= */

    else if (s < 11) {

      active = 1;

      drawLivingField({

        X,

        Y,

        t,

        join:
          smooth((s - 5) / 2.5),

        harmony: 0,

        generativity: 0,

        axis: 0

      });

      title(

        "気結び",

        "Ki musubi",

        "Energies enter into relationship."

      );

    }


    /* =========================================
       03 — 合気産び
       THREEFOLD GENERATIVITY
       ========================================= */

    else if (s < 25) {

      active = 2;

      const trans =
        transformation(s - 11);

      drawLivingField({

        X,

        Y,

        t,

        join: 1,

        harmony:
          trans.harmony,

        nucleus:
          trans.nucleus,

        generativity:
          trans.generativity,

        axis:
          trans.axis,

        third:
          trans.third,

        trans

      });

      transformTitle(
        trans,
        s - 11
      );

    }


    /* =========================================
       04 — 気後援
       COLLECTIVE PARTICIPATION
       ========================================= */

    else {

      active = 3;

      const elapsed =
        Math.min(15, s - 25);

      const phase =
        collectivePhase(elapsed);

      drawLivingField({

        X,

        Y,

        t,

        third: 1,

        growth:
          phase.growth,

        patronElapsed:
          phase.patronElapsed,

        collective:
          phase

      });

      if (s < 32) {

        title(

          "気後援",

          "Ki Kōen",

          STAGES[3].meaning

        );

      }


      /* =======================================
         TWO EXPRESSIONS OF FRUITION

         実結び — Mi musubi
         実産び — Mi Musubi

         No separate Minori stage.
         ======================================= */

      else if (s < 37) {

        title(

          "実結び ・ 実産び",

          "Mi musubi · Mi Musubi",

          "Cultivated fruition · Generative fruition"

        );

      }


      /* =======================================
         HOLY CITY
         ======================================= */

      else if (s < 40) {

        title(

          MANIFESTATIONS.seito.jp,

          MANIFESTATIONS.seito.en,

          FRUIT_CAPTION

        );

      }


      /* =======================================
         INSTITUTIONAL MANIFESTATIONS
         ======================================= */

      else {

        const index = Math.min(

          keys.length - 1,

          Math.floor((s - 40) / 5)

        );

        showFruit(

          keys[index],

          (s - 40) % 5

        );

      }

    }


    /* Update narrative navigation */

    buttons.forEach((b, i) => {

      b.classList.toggle(

        "active",

        i === active

      );

      b.setAttribute(

        "aria-pressed",

        String(i === active)

      );

    });

    scrub.value = s;

    $("time").textContent =

      s.toFixed(1) +

      " s · " +

      (

        s < 40

          ? "Creation narrative"

          : "Living manifestations"

      );

    pause.textContent = paused

      ? "▶ Play"

      : "Ⅱ Pause";

  }


/* =====================================================
   RESPONSIVE CANVAS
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
   PLAYBACK
   ===================================================== */

  function seek(v) {

    clock = Math.max(

      0,

      Math.min(end - 0.01, v)

    );

    renderTime = clock;

    draw();

  }


  function tick(now) {

    if (disposed) return;

    const dt = previous

      ? Math.min(

          0.05,

          (now - previous) / 1000

        )

      : 0;

    previous = now;

    if (!paused && visible) {

      clock += dt;

      renderTime += dt;

      if (clock >= end) {

        if (fieldOnly) {

          clock = end - 0.01;

        } else {

          clock = fixed

            ? 0

            : CORE_DURATION;

        }

      }

      if (now - lastDraw >= 30) {

        draw();

        lastDraw = now;

      }

    }

    frame =
      requestAnimationFrame(tick);

  }


/* =====================================================
   INTERACTIVE CONTROLS
   ===================================================== */

  buttons.forEach(b => {

    b.onclick = () => {

      seek(+b.dataset.t);

    };

  });


  pause.onclick = () => {

    paused = !paused;

    draw();

  };


  $("replay").onclick = () => {

    paused = reduced.matches;

    seek(0);

  };


  $("fruit").onclick = () => {

    if (!fixed) {

      seek(

        clock < 40

          ? 40

          : 40 + 5 * (

              (

                Math.floor(
                  (clock - 40) / 5
                ) + 1

              ) % keys.length

            )

      );

    }

  };


  scrub.oninput = () => {

    paused = true;

    seek(+scrub.value);

  };


/* =====================================================
   ACCESSIBILITY AND RESOURCE MANAGEMENT
   ===================================================== */

  const onMotion = () => {

    if (reduced.matches) {

      paused = true;

      draw();

    }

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

        })

      : null;

  intersection?.observe(host);

  window.addEventListener(

    "resize",

    resize

  );

  resize();

  frame =
    requestAnimationFrame(tick);


  return () => {

    disposed = true;

    cancelAnimationFrame(frame);

    observer?.disconnect();

    intersection?.disconnect();

    reduced.removeEventListener?.(

      "change",

      onMotion

    );

    window.removeEventListener(

      "resize",

      resize

    );

    root.replaceChildren();

  };

}


/* =====================================================
   REGISTER THE UNIVERSAL WEB COMPONENT
   ===================================================== */

export class AikiMusubiElement extends HTMLElement {

  static observedAttributes = [

    "manifestation",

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


if (!customElements.get("aiki-musubi")) {

  customElements.define(

    "aiki-musubi",

    AikiMusubiElement

  );

}
