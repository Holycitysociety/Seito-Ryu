
import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { createRoot } from "react-dom/client";
import { createThirdwebClient } from "thirdweb";

import {
  ThirdwebProvider,
  ConnectButton,
  AutoConnect,
  useActiveAccount,
  useActiveWallet,
  useConnectModal,
  useIsAutoConnecting
} from "thirdweb/react";

import { inAppWallet } from "thirdweb/wallets";

/* =====================================================
   SEITO-RYŪ
   聖都流

   AIKI MUSUBI
   VERTICAL KANJI TRANSMUTATION
   COLLECTIVE GENERATIVITY
   KI PATRON WALLET
===================================================== */

/* THIRDWEB CONFIGURATION */

const CLIENT_ID =
  import.meta.env.VITE_THIRDWEB_CLIENT_ID;

const client = CLIENT_ID
  ? createThirdwebClient({
      clientId: CLIENT_ID
    })
  : null;

const wallets = [
  inAppWallet({
    auth: {
      options: ["email", "google", "passkey"]
    }
  })
];

const APP_METADATA = {
  name: "Seito-ryū",
  description: "Ki Musubi · Ki Patron Wallet",
  url: window.location.origin,
  logoUrl:
    window.location.origin +
    "/assets/seito-mon.png"
};

/* =====================================================
   VISUAL CONFIGURATION

   RADIAL PLASMA 20
===================================================== */

const TAU = Math.PI * 2;

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1,
  patronCount: 144,
  sphereFinalRadius: 2.75
};

const AUTO_PLAY = {
  enabled: true,
  manualHold: 15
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

const random = i => {
  const n =
    Math.sin(i * 127.1 + 311.7) *
    43758.5453;

  return n - Math.floor(n);
};

/* =====================================================
   CANONICAL NARRATIVE

   0. KI
   1. KI MUSUBI
   2. VERTICAL TRANSMUTATION
   3. AIKI MUSUBI
   4. COLLECTIVE AIKI MUSUBI
===================================================== */

const STAGES = [
  {
    jp: "気",
    en: "KI",
    meaning: "Created potential.",
    duration: 5
  },
  {
    jp: "気結び",
    en: "KI MUSUBI",
    meaning:
      "Distinct energies enter into relationship.",
    duration: 6
  },
  {
    jp: "",
    en: "KI MUSUBI",
    meaning:
      "Ai enters, harmonizing energies.",
    duration: 14
  },
  {
    jp: "合気産び",
    en: "AIKI MUSUBI",
    meaning:
      "Ai enters, harmonizing energies, which become spontaneously generative.",
    duration: 10
  },
  {
    jp: "合気産び",
    en: "COLLECTIVE AIKI MUSUBI",
    meaning:
      "As each patron’s Ki enters the generative center, the common field expands, encompassing the whole and bearing ever greater fruit.",
    duration: 15
  }
];

const TOTAL_DURATION =
  STAGES.reduce(
    (total, stage) =>
      total + stage.duration,
    0
  );

/* PUBLIC OFFERINGS */

const OFFERINGS = [
  {
    id: "budokai",
    jp: "武道会",
    en: "Holy City Budō Society",
    desc:
      "Training · Instructors · Founding membership"
  },
  {
    id: "patrons",
    jp: "後援",
    en: "Ki Patron Society",
    desc:
      "Support the founding of a living tradition"
  },
  {
    id: "kimusubi",
    jp: "気結び",
    en: "Ki Musubi",
    desc:
      "Relationships · Projects · Participation"
  },
  {
    id: "library",
    jp: "伝書",
    en: "Library",
    desc:
      "Educational content · Illustrated technical folios"
  },
  {
    id: "account",
    jp: "気両",
    en: "Ki Patron Wallet",
    desc:
      "KIRYŌ · Contributions · Entitlements"
  }
];

/* =====================================================
   NARRATIVE CLOCK

   One shared clock controls:
   - Animation
   - Stage progression
   - Text transformation
   - Pause and resume
   - Manual stage selection

   Prevents animation and captions from
   drifting out of synchronization.
===================================================== */

function useNarrative({
  initialStage = 0,
  sequence = true
} = {}) {

  const [reducedMotion, setReducedMotion] =
    useState(() =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    );

  const clock = useRef({
    stage: initialStage,
    elapsed: 0,
    time: 0,
    paused: false,
    manual: false,
    reduced: reducedMotion
  });

  const [view, setView] = useState({
    stage: initialStage,
    phase: 0,
    paused: false
  });

  const phaseOf = (stage, elapsed) => {
    if (stage !== 2) return 0;
    if (elapsed < 2.5) return 0;
    if (elapsed < 6.5) return 1;
    if (elapsed < 11.5) return 2;
    return 3;
  };

  function publish() {
    const state = clock.current;

    const next = {
      stage: state.stage,
      phase: phaseOf(
        state.stage,
        state.elapsed
      ),
      paused: state.paused
    };

    setView(previous =>
      previous.stage === next.stage &&
      previous.phase === next.phase &&
      previous.paused === next.paused
        ? previous
        : next
    );
  }

  function selectStage(stage) {
    const state = clock.current;

    state.stage = stage;
    state.manual = true;

    state.elapsed =
      state.reduced || state.paused
        ? STAGES[stage].duration - 0.01
        : 0;

    publish();
  }

  function togglePlayback() {
    clock.current.paused =
      !clock.current.paused;

    publish();
  }

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function update() {
      clock.current.reduced =
        media.matches;

      setReducedMotion(media.matches);

      if (media.matches) {
        clock.current.elapsed =
          STAGES[
            clock.current.stage
          ].duration - 0.01;
      }

      publish();
    }

    update();

    if (media.addEventListener) {
      media.addEventListener(
        "change", update
      );

      return () =>
        media.removeEventListener(
          "change", update
        );
    }

    media.addListener(update);

    return () =>
      media.removeListener(update);

  }, []);

  useEffect(() => {
    let frame;
    let previousTime = 0;

    function tick(now) {
      const dt = previousTime
        ? Math.min(
            0.05,
            (now - previousTime) / 1000
          )
        : 0;

      previousTime = now;

      const state = clock.current;

      if (
        !state.paused &&
        !state.reduced
      ) {
        state.time += dt;
        state.elapsed += dt;

        const duration =
          STAGES[state.stage].duration;

        const hold = state.manual
          ? Math.max(
              duration,
              AUTO_PLAY.manualHold
            )
          : duration;

        if (state.elapsed >= hold) {
          if (
            sequence &&
            AUTO_PLAY.enabled
          ) {
            state.stage =
              (state.stage + 1) %
              STAGES.length;

            state.elapsed = 0;
            state.manual = false;
          } else {
            state.elapsed = duration;
          }
        }

        publish();
      }

      frame =
        requestAnimationFrame(tick);
    }

    frame =
      requestAnimationFrame(tick);

    return () =>
      cancelAnimationFrame(frame);

  }, [sequence]);

  return {
    clock,
    stage: view.stage,
    phase: view.phase,
    paused: view.paused,
    reducedMotion,
    selectStage,
    togglePlayback
  };
}

/* =====================================================
   ENERGY FIELD

   気
   気結び

   愛 enters from Heaven.

   結 transmutes into 産.
   合 manifests above 気.

   合気産び emerges.

   Patron Ki enters the central sphere,
   which expands to encompass the whole.
===================================================== */

function EnergyField({ clock }) {
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const c = cv.getContext("2d");

    if (!c) return;

    let W = 340;
    let H = 460;
    let frame;
    let lastSignature = "";

    /* COSMIC BACKGROUND */

    const stars = Array.from(
      { length: 75 },
      (_, i) => ({
        a: i * 2.399963,
        u: random(i + 400),
        v: 0.02 + random(i + 500) * 0.04
      })
    );

    /* GOLDEN FRUIT */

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

    /* INDIVIDUAL PATRON KI

       Nonuniform entry points.
       Independent curved trajectories.
       Gradual movement into the sphere.

       These are illustrative particles,
       not actual patron account data.
    */

    const patrons = Array.from(
      { length: STYLE.patronCount },
      (_, i) => ({
        start:
          Math.floor(i / 3) * 0.19 +
          random(i + 10) * 0.24,

        duration:
          2.0 + random(i + 30) * 1.6,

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

    /* DRAWING PRIMITIVES */

    function glow(x, y, r, color, opacity) {
      if (r < 0.1 || opacity <= 0.001) {
        return;
      }

      const gradient =
        c.createRadialGradient(
          x, y, 0, x, y, r
        );

      gradient.addColorStop(
        0,
        `rgba(${color},${clamp(opacity)})`
      );

      gradient.addColorStop(
        0.3,
        `rgba(${color},${clamp(opacity * 0.34)})`
      );

      gradient.addColorStop(
        1,
        `rgba(${color},0)`
      );

      c.fillStyle = gradient;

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

    function line(
      x1, y1, x2, y2,
      color, width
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

      c.font =
        `${size}px ${font}`;

      c.fillStyle = color;
      c.shadowColor = color;
      c.shadowBlur = blur;

      c.fillText(value, x, y);

      c.restore();
    }

    /* =================================================
       BACKGROUND
    ================================================= */

    function drawBackground(X, Y, t) {
      c.globalCompositeOperation =
        "source-over";

      const bg =
        c.createRadialGradient(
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
          x, y,
          x + (1 + u * 5) * Math.cos(s.a),
          y + (1 + u * 5) * Math.sin(s.a),
          `rgba(${ICE},${Math.sin(u * Math.PI) * 0.14})`,
          0.6
        );
      }
    }

    /* =================================================
       HEAVEN AND EARTH
    ================================================= */

    function drawAxis(X, entrance = 1) {
      if (entrance <= 0.001) return;

      const top = 44;
      const bottom = H - 44;

      const beamLength =
        (bottom - top) * entrance;

      const axis =
        c.createLinearGradient(
          X, top, X, bottom
        );

      axis.addColorStop(
        0, "rgba(255,205,80,0)"
      );

      axis.addColorStop(0.08, "#ffd568");
      axis.addColorStop(0.5, "#ffe7a6");
      axis.addColorStop(0.92, "#ffd568");

      axis.addColorStop(
        1, "rgba(255,205,80,0)"
      );

      c.save();

      c.globalCompositeOperation =
        "lighter";

      c.fillStyle = axis;
      c.shadowColor = "#ffc84d";
      c.shadowBlur = 17;

      c.globalAlpha = 0.24 * entrance;

      c.fillRect(
        X - 3,
        top,
        6,
        beamLength
      );

      c.globalAlpha = entrance;

      c.fillRect(
        X - 0.85,
        top,
        1.7,
        beamLength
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
        "天", X, 20, 23,
        "#ffe9ac", entrance, 4
      );

      glyph(
        "HEAVEN", X, 39, 9,
        "#ffe9ac", entrance, 0,
        "Arial, sans-serif"
      );

      glyph(
        "地", X, H - 17, 23,
        "#ffe9ac", earth, 4
      );

      glyph(
        "EARTH", X, H - 37, 9,
        "#ffe9ac", earth, 0,
        "Arial, sans-serif"
      );
    }

    /* =================================================
       PEARLESCENT RADIATION
    ================================================= */

    function pearlRing(
      X, Y, R, u, k, opacity, t
    ) {
      const radius =
        R * (1.95 + u * 1.16);

      const fade =
        Math.sin(Math.PI * u) *
        STYLE.radiation *
        opacity;

      for (let j = 0; j < 120; j++) {
        const a = j / 120 * TAU;
        const b = (j + 1) / 120 * TAU;

        const hue =
          (a / TAU * 360 + t * 6 + k * 65) %
          360;

        const rr =
          radius *
          (1 + 0.006 * Math.sin(a * 9 + t * 0.3));

        const height =
          R * (
            0.12 +
            0.17 * Math.pow(
              0.5 +
              0.5 * Math.sin(a * 7 + t * 0.4 + k),
              2
            )
          );

        const x =
          X + rr * Math.cos(a);

        const y =
          Y + rr * Math.sin(a);

        const x2 =
          X + (rr + height) * Math.cos(a);

        const y2 =
          Y + (rr + height) * Math.sin(a);

        const gradient =
          c.createLinearGradient(
            x, y, x2, y2
          );

        gradient.addColorStop(
          0,
          `hsla(${hue},95%,90%,${fade * 0.7})`
        );

        gradient.addColorStop(
          0.3,
          `hsla(${hue},92%,82%,${fade * 0.3})`
        );

        gradient.addColorStop(
          1,
          `hsla(${hue},90%,80%,0)`
        );

        line(
          x, y, x2, y2,
          gradient,
          Math.max(
            1.4,
            radius * TAU / 120 * 1.15
          )
        );

        c.beginPath();

        c.arc(
          X, Y, rr, a, b + 0.008
        );

        c.strokeStyle =
          `hsla(${hue},90%,92%,${fade * 0.65})`;

        c.lineWidth = 0.65;
        c.stroke();
      }
    }

    /* =================================================
       VERTICAL KANJI TRANSMUTATION

            天
            愛
            ↓

            気
            結
            び

       Then:

            合
            気
            産
            び

       The 愛 character is not given an
       additional English theological gloss.

       結 and 産 occupy the same position.
    ================================================= */

    function drawTransmutation(
      X, Y, elapsed, t
    ) {
      const entry =
        smooth(elapsed / 0.9);

      const descent =
        smooth((elapsed - 2.5) / 3.2);

      const aiFade =
        smooth((elapsed - 2.1) / 0.8) *
        (1 - smooth((elapsed - 5.8) / 1.1));

      const harmony =
        smooth((elapsed - 5.8) / 1.5);

      const transmutation =
        smooth((elapsed - 6.5) / 3.1);

      const dissolution =
        smooth((elapsed - 11.5) / 2.5);

      const opacity =
        1 - dissolution;

      const pulse =
        Math.sin(transmutation * Math.PI);

      const fontSize =
        Math.min(
          W * 0.185,
          H * 0.12,
          68
        );

      const spacing =
        fontSize * 1.16;

      /* Fixed positions preserve
         the visual identity of Musubi. */

      const muY =
        H * 0.57;

      const kiY =
        muY - spacing;

      const harmonyY =
        muY - spacing * 2;

      const biY =
        muY + spacing;

      const aiY =
        48 +
        (kiY - 48) * descent;

      glyph(
        "天",
        X, 20, 24,
        "#ffe3a0",
        opacity,
        5
      );

      glyph(
        "HEAVEN",
        X, 39, 9,
        "#ffe3a0",
        opacity,
        0,
        "Arial, sans-serif"
      );

      /* 愛 descends from Heaven. */

      if (aiFade > 0.001) {
        const beam =
          c.createLinearGradient(
            X, 45,
            X, Math.max(46, aiY)
          );

        beam.addColorStop(
          0,
          "rgba(255,214,100,0)"
        );

        beam.addColorStop(
          0.5,
          `rgba(255,214,100,${0.25 * aiFade * opacity})`
        );

        beam.addColorStop(
          1,
          `rgba(255,235,170,${0.8 * aiFade * opacity})`
        );

        c.globalCompositeOperation =
          "lighter";

        line(
          X, 45,
          X, aiY,
          beam, 1.3
        );

        glow(
          X, aiY,
          fontSize * 1.4,
          GOLD,
          0.65 * aiFade * opacity
        );

        glyph(
          "愛",
          X,
          aiY,
          fontSize,
          "#ffe3a0",
          aiFade * opacity,
          22
        );

        glyph(
          "AI",
          X + fontSize,
          aiY,
          11,
          "#ffe3a0",
          aiFade * opacity,
          0,
          "Arial, sans-serif"
        );
      }

      /* 合 manifests above 気. */

      glow(
        X, harmonyY,
        fontSize * 1.3,
        GOLD,
        0.27 * harmony * opacity
      );

      glyph(
        "合",
        X,
        harmonyY,
        fontSize,
        "#ffe3a0",
        harmony * opacity,
        16
      );

      /* 気 remains in place. */

      glyph(
        "気",
        X,
        kiY,
        fontSize,
        transmutation > 0.5
          ? "#fff0c6"
          : "#e9f2ff",
        entry * opacity,
        10
      );

      /* 結 transmutes into 産. */

      glow(
        X, muY,
        fontSize * 1.6,
        GOLD,
        pulse * 0.85 * opacity
      );

      glyph(
        "結",
        X,
        muY,
        fontSize * (1 + 0.08 * pulse),
        "#e4efff",
        entry *
          (1 - transmutation) *
          opacity,
        12
      );

      glyph(
        "産",
        X,
        muY,
        fontSize * (1 + 0.08 * pulse),
        "#ffe3a0",
        transmutation * opacity,
        20
      );

      /* The び remains unchanged. */

      glyph(
        "び",
        X,
        biY,
        fontSize * 0.83,
        transmutation > 0.5
          ? "#ffe3a0"
          : "#e4efff",
        entry * opacity,
        8
      );

      /* Particles of light mark
         the transformation itself. */

      c.globalCompositeOperation =
        "lighter";

      for (let i = 0; i < 40; i++) {
        const a =
          i * 2.399963 + t * 0.035;

        const r =
          fontSize *
          (0.25 + 0.8 * (i % 17) / 17);

        dot(
          X + Math.cos(a) * r,
          muY + Math.sin(a) * r,
          0.6 + i % 3 * 0.3,
          GOLD,
          pulse * opacity * 0.9
        );
      }

      /* English glosses alongside
         the changing kanji. */

      const side =
        Math.min(
          W - 36,
          X + fontSize * 1.48
        );

      glyph(
        "JOINING",
        side,
        muY,
        10,
        "#bdd2f2",
        entry *
          (1 - transmutation) *
          opacity,
        0,
        "Arial, sans-serif"
      );

      glyph(
        "BRINGING",
        side,
        muY - 7,
        9,
        "#ffe3a0",
        transmutation * opacity,
        0,
        "Arial, sans-serif"
      );

      glyph(
        "FORTH",
        side,
        muY + 7,
        9,
        "#ffe3a0",
        transmutation * opacity,
        0,
        "Arial, sans-serif"
      );

      return dissolution;
    }

    /* =================================================
       THE GOLDEN GENERATIVE SPHERE

       The same sphere grows continuously.

       It begins as the small golden center.
       It becomes a translucent encompassing
       sphere as additional Ki enters it.

       The original white and indigo fields
       remain visible within the whole.
    ================================================= */

    function drawGoldenSphere(
      X, Y, R, growth, opacity, t
    ) {
      if (opacity <= 0.001) return;

      const pulse =
        0.98 + 0.02 * Math.sin(t * 0.7);

      const radius =
        R *
        (
          0.15 +
          (STYLE.sphereFinalRadius - 0.15) *
          growth
        ) *
        pulse;

      const transparency =
        1 - 0.88 * smooth(growth * 2);

      c.globalCompositeOperation =
        "lighter";

      glow(
        X, Y,
        radius * 1.28,
        GOLD,
        (0.22 + growth * 0.14) *
        opacity
      );

      const sphere =
        c.createRadialGradient(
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
      c.arc(X, Y, radius, 0, TAU);

      c.fillStyle = sphere;
      c.shadowColor = "#ffd45c";
      c.shadowBlur = 15 + growth * 12;

      c.fill();

      c.restore();

      /* The sphere's interior remains
         luminous but not opaque. */

      glow(
        X, Y,
        Math.max(R * 0.2, radius * 0.65),
        GOLD,
        0.2 * growth * opacity
      );
    }

    /* =================================================
       PATRON KI ENTERS THE CENTRAL SPHERE

       Not fixed lanes.
       Not a separate collective shell.
       Not a rigid whirlpool.
       Not absorption into the side fields.

       Every individual Ki enters
       the central generative sphere.
    ================================================= */

    function drawPatrons(
      X, Y, R, elapsed
    ) {
      const active = [];

      for (const p of patrons) {
        const u =
          (elapsed - p.start) /
          p.duration;

        if (u < 0 || u >= 1) {
          continue;
        }

        function position(v) {
          const progress = clamp(v);
          const f = smooth(progress);

          const outer =
            Math.min(W, H) * p.radius;

          const r =
            outer * (1 - f);

          const a =
            p.angle +
            p.bend * f +
            0.35 * f * f;

          const z =
            R * p.depth *
            (1 - f);

          const perspective =
            520 / (520 - z);

          return {
            x:
              X +
              r * Math.cos(a) *
              perspective,

            y:
              Y +
              (
                r * Math.sin(a) * 0.94 -
                z * 0.23
              ) *
              perspective,

            z,
            perspective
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
        (a, b) =>
          a.point.z - b.point.z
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
          p.size * q.perspective;

        c.globalCompositeOperation =
          "lighter";

        /* Short organic trailing glows. */

        for (let j = 6; j >= 1; j--) {
          const v = u - j * 0.016;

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

      /* A subtle pulse when patron Ki
         reaches the generative center. */

      for (const p of patrons) {
        const age =
          elapsed -
          p.start -
          p.duration;

        if (age < 0 || age > 0.3) {
          continue;
        }

        glow(
          X, Y,
          R * 0.65,
          GOLD,
          Math.sin(age / 0.3 * Math.PI) *
          0.08
        );
      }
    }

    /* =================================================
       GOLDEN FRUIT

       Independent golden motes.
       No connecting lines.
===================================================== */

    function drawFruit(
      X, Y, R, growth, opacity, t
    ) {
      c.globalCompositeOperation =
        "lighter";

      for (let i = 0; i < seeds.length; i++) {
        const p = seeds[i];

        const extra =
          i < 46
            ? 1
            : smooth(
                growth * 2 -
                (i - 46) /
                (seeds.length - 46)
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

    /* =================================================
       LIVING AIKI MUSUBI

       The two original fields remain
       distinct and retain their size.

       The golden sphere enlarges
       around both of them.
    ================================================= */

    function drawLivingField({
      X,
      Y,
      t,
      join = 1,
      harmony = 1,
      growth = 0,
      patronElapsed = -1,
      opacity = 1,
      reduced = false
    }) {
      if (opacity <= 0.001) return;

      const R =
        Math.min(
          W * 0.165,
          H * 0.145
        );

      const angle =
        t * 0.58;

      const tilt =
        1.13 +
        0.08 * Math.sin(t * 0.05);

      const orbit =
        R * (1.6 - 0.6 * harmony);

      function project(a, r = orbit) {
        const z =
          r * Math.sin(a) *
          Math.cos(tilt);

        const s =
          520 / (520 - z);

        return {
          x:
            X + r * Math.cos(a) * s,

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

      /* Expanding gold sphere behind
         the two original energy fields. */

      if (growth > 0.001) {
        drawGoldenSphere(
          X, Y, R,
          growth,
          opacity * harmony,
          t
        );
      }

      /* Pearlescent radiation. */

      if (harmony > 0.001) {
        for (let k = 0; k < 3; k++) {
          pearlRing(
            X, Y,
            R * (1 + growth * 0.14),
            (t * 0.045 + k / 3) % 1,
            k,
            harmony * opacity,
            t
          );
        }
      }

      drawAxis(
        X,
        harmony * opacity
      );

      /* Tapered outer-circumference trails. */

      c.globalCompositeOperation =
        "lighter";

      for (let i = 0; i < 2; i++) {
        const color =
          i ? INDIGO : ICE;

        for (let j = 76; j >= 1; j--) {
          const u =
            j / 76;

          const rr =
            orbit +
            R * 0.91 *
            Math.sin(u * Math.PI / 2);

          const p =
            project(
              angle +
              i * Math.PI -
              u * Math.PI * STYLE.trails,
              rr
            );

          const size =
            R * (
              0.035 +
              0.67 *
              Math.pow(1 - u, 1.15)
            );

          const f =
            Math.pow(1 - u, 0.65) *
            STYLE.trails *
            join *
            opacity;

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
              ICE,
              f * 0.028
            );
          }
        }
      }

      /* The original two Ki centers. */

      const pair = [0, 1].map(i => {
        const p =
          project(angle + i * Math.PI);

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

          i
        };
      });

      pair.sort(
        (a, b) => a.z - b.z
      );

      for (const p of pair) {
        const r =
          R * p.s;

        const color =
          p.i ? INDIGO : ICE;

        c.globalCompositeOperation =
          "lighter";

        glow(
          p.x, p.y,
          r * 1.25,
          color,
          0.25 * opacity
        );

        glow(
          p.x, p.y,
          r * 0.72,
          color,
          0.29 * opacity
        );

        glow(
          p.x, p.y,
          r * 0.2,
          ICE,
          0.4 * opacity
        );

        glyph(
          "気",
          p.x,
          p.y + r * 0.04,
          r * 0.76,
          "#f1f8ff",
          opacity,
          12
        );
      }

      /* Patrons enter the generative center. */

      if (
        patronElapsed >= 0 &&
        !reduced
      ) {
        drawPatrons(
          X, Y, R,
          patronElapsed
        );
      }

      if (harmony > 0.001) {
        c.globalCompositeOperation =
          "lighter";

        glow(
          X, Y,
          R * 0.72,
          GOLD,
          (0.34 + growth * 0.12) *
          harmony *
          opacity
        );

        glow(
          X, Y,
          R * 0.36,
          "255,184,38",
          0.7 * harmony *
          opacity *
          (1 - growth * 0.5)
        );

        glow(
          X, Y,
          R * 0.19,
          "255,242,170",
          0.95 * harmony *
          opacity *
          (1 - growth * 0.65)
        );

        /* Initially the golden sphere is
           small and concentrated.

           As it enlarges, the expanded
           sphere is rendered behind the Ki.
        */

        if (growth <= 0.001) {
          drawGoldenSphere(
            X, Y, R,
            0,
            harmony * opacity,
            t
          );
        }

        drawFruit(
          X, Y, R,
          growth,
          harmony * opacity,
          t
        );
      }

      c.globalCompositeOperation =
        "source-over";
    }

    /* =================================================
       MAIN NARRATIVE RENDERER
    ================================================= */

    function draw() {
      if (!W || !H) return;

      const state =
        clock.current;

      const stage =
        state.stage;

      const elapsed =
        state.elapsed;

      const t =
        state.time * STYLE.speed;

      const X =
        W / 2;

      const Y =
        H * 0.48;

      drawBackground(X, Y, t);

      /* STAGE 0 — KI */

      if (stage === 0) {
        drawLivingField({
          X, Y, t,
          join: 0,
          harmony: 0,
          reduced: state.reduced
        });

        return;
      }

      /* STAGE 1 — KI MUSUBI */

      if (stage === 1) {
        const join =
          state.reduced
            ? 1
            : smooth(elapsed / 2.5);

        drawLivingField({
          X, Y, t,
          join,
          harmony: 0,
          reduced: state.reduced
        });

        return;
      }

      /* INTERLUDE — VERTICAL TRANSMUTATION */

      if (stage === 2) {
        if (state.reduced) {
          drawTransmutation(
            X, Y, 10.5, t
          );

          return;
        }

        /* Fade out the preceding
           living Ki Musubi visualization. */

        const prior =
          1 - smooth(elapsed / 1.0);

        if (prior > 0.001) {
          drawLivingField({
            X, Y, t,
            join: 1,
            harmony: 0,
            opacity: prior
          });
        }

        const dissolution =
          drawTransmutation(
            X, Y, elapsed, t
          );

        /* The completed kanji dissolves
           into the Aiki Musubi visualization. */

        if (dissolution > 0.001) {
          drawLivingField({
            X, Y, t,
            join: 1,
            harmony: 1,
            opacity: dissolution
          });
        }

        return;
      }

      /* STAGE 3 — AIKI MUSUBI */

      if (stage === 3) {
        drawLivingField({
          X, Y, t,
          join: 1,
          harmony: 1,
          growth: 0,
          reduced: state.reduced
        });

        return;
      }

      /* STAGE 4 — COLLECTIVE AIKI MUSUBI

         Growth is calculated from
         actual illustrative Ki arrivals.

         The golden sphere expands,
         not the two original fields.
      */

      if (stage === 4) {
        const patronElapsed =
          Math.max(0, elapsed - 0.6);

        const absorbed =
          patrons.filter(
            p =>
              patronElapsed >=
              p.start + p.duration
          ).length;

        const growth =
          state.reduced
            ? 1
            : absorbed / patrons.length;

        drawLivingField({
          X, Y, t,
          join: 1,
          harmony: 1,
          growth,
          patronElapsed,
          reduced: state.reduced
        });
      }
    }

    /* RESPONSIVE CANVAS */

    function resize() {
      W = cv.clientWidth;
      H = cv.clientHeight;

      if (!W || !H) return;

      const d =
        Math.min(
          window.devicePixelRatio || 1,
          2
        );

      cv.width = Math.round(W * d);
      cv.height = Math.round(H * d);

      c.setTransform(
        d, 0, 0, d, 0, 0
      );

      lastSignature = "";
      draw();
    }

    /* Render only when the clock changes. */

    function tick() {
      const state =
        clock.current;

      const signature =
        `${state.stage}:${state.elapsed}:${state.time}:${state.reduced}`;

      if (signature !== lastSignature) {
        lastSignature = signature;
        draw();
      }

      frame =
        requestAnimationFrame(tick);
    }

    resize();

    const observer =
      new ResizeObserver(resize);

    observer.observe(cv);

    frame =
      requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };

  }, [clock]);

  return (
    <canvas
      ref={canvas}
      className="energy-field"
      role="img"
      aria-label={
        "Ki Musubi. Ai descends from Heaven. " +
        "The kanji for joining transforms into " +
        "the kanji for generation. Aiki Musubi " +
        "emerges, and patron Ki enters the " +
        "expanding golden generative sphere."
      }
    />
  );
}

/* =====================================================
   MUSUBI NARRATIVE COMPONENT
===================================================== */

function Musubi() {
  const narrative =
    useNarrative();

  const {
    stage,
    phase,
    clock,
    paused,
    reducedMotion,
    selectStage,
    togglePlayback
  } = narrative;

  const current =
    STAGES[stage];

  let heading =
    current.en;

  let meaning =
    current.meaning;

  if (stage === 2) {
    if (phase === 0) {
      heading = "KI MUSUBI";

      meaning =
        "Distinct energies enter into relationship.";
    }

    if (phase === 1) {
      heading = "AI";

      meaning =
        "Ai enters, harmonizing energies.";
    }

    if (phase === 2) {
      heading = "MUSUBI";

      meaning =
        "Mundane joining becomes participation in divine creation.";
    }

    if (phase === 3) {
      heading = "AIKI MUSUBI";

      meaning =
        "Mundane joining becomes participation in divine creation.";
    }
  }

  const controls = [
    {
      stage: 0,
      jp: "気",
      en: "KI"
    },
    {
      stage: 1,
      jp: "気結び",
      en: "MUSUBI"
    },
    {
      stage: 3,
      jp: "合気産び",
      en: "AIKI MUSUBI"
    },
    {
      stage: 4,
      jp: "共",
      en: "COLLECTIVE"
    }
  ];

  const activeStage =
    stage === 2 ? 3 : stage;

  return (
    <section className="musubi">

      <EnergyField clock={clock}/>

      <div className="identity musubi-identity">

        {stage !== 2 && (
          <div className="jp gold">
            {current.jp}
          </div>
        )}

        <h1>{heading}</h1>

        <p className="motto">
          {meaning}
        </p>

      </div>

      <div className="stage-grid">
        {controls.map(item => (
          <button
            key={item.stage}
            type="button"
            className={
              activeStage === item.stage
                ? "active"
                : ""
            }
            aria-pressed={
              activeStage === item.stage
            }
            onClick={() =>
              selectStage(item.stage)
            }
          >
            <strong>
              {item.jp}
            </strong>

            <small>
              {item.en}
            </small>
          </button>
        ))}
      </div>

      {/* The transformation interlude
          is automatic, not an additional
          permanent stage button. */}

      {!reducedMotion && (
        <div className="playback-control">
          <button
            className="playback-button"
            type="button"
            onClick={togglePlayback}
            aria-pressed={paused}
            aria-label={
              paused
                ? "Resume animation"
                : "Pause animation"
            }
          >
            <span>
              {paused ? "▶" : "Ⅱ"}
            </span>

            <span>
              {paused ? "PLAY" : "AUTO"}
            </span>
          </button>

          <button
            className="playback-button"
            type="button"
            onClick={() => selectStage(0)}
            aria-label="Replay narrative"
          >
            ↻ REPLAY
          </button>
        </div>
      )}

    </section>
  );
}

/* =====================================================
   STANDALONE COLLECTIVE FIELD

   Used in the Ki Patron Society page.
===================================================== */

function CollectiveField() {
  const { clock } =
    useNarrative({
      initialStage: 4,
      sequence: false
    });

  return (
    <EnergyField clock={clock}/>
  );
}

/* =====================================================
   ICONS AND WORDMARKS
===================================================== */

function LockIcon() {
  return (
    <svg
      width="15"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <rect
        x="5"
        y="10"
        width="14"
        height="11"
        rx="2"
      />
      <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
      <path d="M12 14v3"/>
    </svg>
  );
}

function Chevron() {
  return (
    <svg
      width="9"
      height="16"
      viewBox="0 0 9 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M1 1l6 7-6 7"/>
    </svg>
  );
}

function PatronTitle({ society = false }) {
  return (
    <div className="patron-title">

      <span>KI</span>

      <span className="patron-word">
        PATRON

        <small>
          <span>パ</span>
          <span>ト</span>
          <span>ロ</span>
          <span>ン</span>
        </small>
      </span>

      <span>
        {society
          ? "SOCIETY"
          : "WALLET"}
      </span>

    </div>
  );
}

/* =====================================================
   HEADER
===================================================== */

function Header({
  authenticated,
  onSignIn,
  busy
}) {
  return (
    <header className="header">

      <a href="#" className="brand">
        <img
          src="/assets/seito-mon.png"
          alt="Seito-ryū crest"
        />

        <div>
          <div className="brand-jp">
            聖都流
          </div>

          <div className="brand-en">
            SEITO-RYŪ
          </div>
        </div>
      </a>

      <nav className="header-nav">

        <a
          href="/Seito.html"
          className="engi-link"
        >
          縁起 · ENGI
        </a>

        {authenticated ? (
          <a
            href="#account"
            className="header-signin"
          >
            WALLET
          </a>
        ) : (
          <button
            className="header-signin"
            onClick={onSignIn}
            disabled={busy}
          >
            SIGN IN
          </button>
        )}

      </nav>

    </header>
  );
}

/* =====================================================
   PUBLIC OFFERINGS
===================================================== */

function OfferingsMenu({
  authenticated,
  onEnter,
  busy
}) {
  return (
    <section className="offerings">
      {OFFERINGS.map(item => (
        <button
          className="offering-row"
          key={item.id}
          disabled={busy}
          onClick={() => onEnter(item.id)}
        >
          <span className="offering-jp">
            {item.jp}
          </span>

          <span className="offering-copy">
            <strong>{item.en}</strong>
            <small>{item.desc}</small>
          </span>

          <span className="offering-icons">
            {!authenticated && <LockIcon/>}
            <Chevron/>
          </span>
        </button>
      ))}
    </section>
  );
}

/* =====================================================
   PUBLIC LANDING PAGE
===================================================== */

function PublicHome({
  onEnter,
  onSignIn,
  busy,
  reconnecting,
  error
}) {
  return (
    <>
      <Musubi/>

      <OfferingsMenu
        authenticated={false}
        onEnter={onEnter}
        busy={busy}
      />

      <div className="join-area">

        <button
          className="join-button"
          onClick={onSignIn}
          disabled={busy}
        >
          {busy
            ? "CONNECTING…"
            : "JOIN · SIGN IN"}
        </button>

        <div className="auth-methods">
          EMAIL · GOOGLE · PASSKEY
        </div>

        {reconnecting && (
          <p className="fine" role="status">
            Restoring your account…
          </p>
        )}

        {error && (
          <p
            className="auth-error"
            role="alert"
          >
            {error}
          </p>
        )}

        {!client && (
          <p
            className="auth-error"
            role="alert"
          >
            Sign-in requires Thirdweb configuration.
          </p>
        )}

      </div>
    </>
  );
}

/* =====================================================
   CONNECTED ACCOUNT
===================================================== */

function ConnectedControl() {
  return (
    <section className="connected-bar">

      <a
        className="account-indicator"
        href="#account"
      >
        <span className="status-dot"/>
        <span>KI PATRON WALLET</span>
      </a>

      {client && (
        <ConnectButton
          client={client}
          wallets={wallets}
          appMetadata={APP_METADATA}
          showAllWallets={false}
          autoConnect={false}
          theme="dark"
        />
      )}

    </section>
  );
}

/* =====================================================
   AUTHENTICATED DASHBOARD
===================================================== */

function Dashboard({ account, onEnter }) {
  return (
    <>
      <Musubi/>

      <a
        className="wallet-summary"
        href="#account"
      >
        <div className="jp gold">
          気後援ウォレット
        </div>

        <PatronTitle/>

        <div className="wallet-status">
          <span className="status-dot"/>
          Connected
        </div>

        <p className="address">
          {account.address}
        </p>

        <div className="summary-divider"/>

        <div className="balance-row">
          <div>
            <small>ECONOMIC ACCOUNT</small>

            <h2 className="gold">
              気両 · KIRYŌ
            </h2>
          </div>

          <div className="balance">—</div>
        </div>

        <small>
          Open Ki Patron Wallet
        </small>

      </a>

      <OfferingsMenu
        authenticated={true}
        onEnter={onEnter}
        busy={false}
      />
    </>
  );
}

/* =====================================================
   ACCOUNT NAVIGATION
===================================================== */

function AccountRow({
  jp,
  en,
  desc,
  href
}) {
  return (
    <a className="account-row" href={href}>

      <span className="row-jp">
        {jp}
      </span>

      <span className="account-copy">
        <strong>{en}</strong>
        <small>{desc}</small>
      </span>

      <span className="account-chevron">
        <Chevron/>
      </span>

    </a>
  );
}

/* =====================================================
   KI PATRON WALLET
===================================================== */

function Account({ account }) {
  const [copyStatus, setCopyStatus] =
    useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(
        account.address
      );

      setCopyStatus("Address copied.");
    } catch {
      setCopyStatus(
        "Unable to copy automatically."
      );
    }
  }

  return (
    <section className="account">

      <div className="identity">
        <div className="jp gold">
          気後援ウォレット
        </div>

        <PatronTitle/>
      </div>

      <div className="panel gold-panel">

        <small className="section-label">
          ECONOMIC ACCOUNT
        </small>

        <h2 className="gold">
          気両 · KIRYŌ
        </h2>

        <div className="balance">—</div>

        <div className="balance-row">
          <span>USDC balance</span>
          <span>—</span>
        </div>

      </div>

      <section className="account-menu">

        <AccountRow
          jp="気結び"
          en="Ki Musubi"
          desc="Relationships and participation"
          href="#kimusubi"
        />

        <AccountRow
          jp="後援"
          en="Patronage"
          desc="Supported projects and commitments"
          href="#patrons"
        />

        <AccountRow
          jp="門人会"
          en="Membership"
          desc="Enrollment and institutional status"
          href="#membership"
        />

        <AccountRow
          jp="伝書"
          en="Library"
          desc="Authorized educational content"
          href="#library"
        />

        <AccountRow
          jp="記録"
          en="History"
          desc="Payments, receipts and entitlements"
          href="#history"
        />

      </section>

      <div className="panel wallet-details">

        <small className="section-label">
          KI PATRON IDENTITY
        </small>

        <div className="wallet-status">
          <span className="status-dot"/>
          Connected
        </div>

        <p className="address">
          {account.address}
        </p>

        <button
          className="secondary-button full-width"
          onClick={copyAddress}
        >
          Copy wallet address
        </button>

        {copyStatus && (
          <p className="fine" role="status">
            {copyStatus}
          </p>
        )}

      </div>

      <div className="denominations">

        <div>
          <strong>1</strong>
          <small>KIRYŌ</small>
          <p>10 mg</p>
        </div>

        <div>
          <strong>100</strong>
          <small>KIRYŌ</small>
          <p>1 gram</p>
        </div>

        <div>
          <strong>1,600</strong>
          <small>KIRYŌ</small>
          <p>16 grams</p>
        </div>

      </div>

      <p className="fine">
        Gold-denominated unit of account.
        KIRYŌ balance and settlement services
        are not yet enabled.
      </p>

    </section>
  );
}

/* =====================================================
   SEITO AIKI BUDŌKAI
===================================================== */

function Budokai() {
  return (
    <section className="identity budokai">

      <div className="jp gold">
        聖都合気武道会
      </div>

      <h1>
        SEITO AIKI BUDŌKAI
      </h1>

      <p>Holy City Budō Society</p>

      <img
        className="feature-image"
        src="/assets/Charleston-hero.jpg"
        alt="Charleston"
      />

      <p>
        Charleston · South Carolina
      </p>

      <a
        className="primary-button"
        href="#membership"
      >
        Founding Membership
      </a>

      <a
        className="secondary-button"
        href="#instructors"
      >
        Instructor Registry
      </a>

      <a
        className="secondary-button"
        href="#patrons"
      >
        Ki Patron Society
      </a>

      <a
        className="secondary-button"
        href="/Budokai.html"
      >
        About the Budōkai
      </a>

    </section>
  );
}

/* =====================================================
   KI PATRON SOCIETY
===================================================== */

function Patrons() {
  return (
    <section className="patrons">

      <div className="identity">

        <div className="jp gold">
          後援
        </div>

        <PatronTitle society/>

        <p className="motto">
          {STAGES[4].meaning}
        </p>

      </div>

      <CollectiveField/>

      <div className="panel patron-panel">

        <small className="section-label">
          FOUNDING PATRONAGE
        </small>

        <h2>
          Participate in the Founding Days
        </h2>

        <p>
          Support the establishment and
          development of the Seito Aiki Budōkai
          and its educational activities.
        </p>

        <div className="patron-goal">
          $2,500
        </div>

        <small>
          Initial founding objective
        </small>

        <button
          className="primary-button full-width"
          disabled
        >
          Patronage checkout not yet enabled
        </button>

      </div>

      <a
        className="secondary-button"
        href="#account"
      >
        Ki Patron Wallet
      </a>

    </section>
  );
}

/* =====================================================
   FOUNDING MEMBERSHIP
===================================================== */

function Membership() {
  return (
    <section className="identity">

      <div className="jp gold">
        門人会
      </div>

      <h1>MONJINKAI</h1>

      <p className="motto">
        Founding Membership
      </p>

      <div className="panel">

        <small className="section-label">
          FOUNDING COHORT
        </small>

        <h2>10–15 members</h2>

        <div className="membership-price">
          $150
          <small> / month</small>
        </div>

        <p>
          Admission is by individual
          application and approval.
        </p>

        <button
          className="primary-button full-width"
          disabled
        >
          Enrollment not yet enabled
        </button>

      </div>

      <p className="fine">
        Account creation does not confer
        membership, rank or teaching authority.
      </p>

      <a
        className="secondary-button"
        href="#budokai"
      >
        Return to Budōkai
      </a>

    </section>
  );
}

/* =====================================================
   INSTRUCTOR REGISTRY
===================================================== */

function Instructors() {
  return (
    <section className="identity">

      <div className="jp gold">
        指導者
      </div>

      <h1>INSTRUCTOR REGISTRY</h1>

      <div className="panel">

        <h2>
          Japanese Martial Traditions
        </h2>

        <p>
          Qualified instructors are invited
          to express interest in participating
          in the formation of the
          Seito Aiki Budōkai.
        </p>

        <p>
          Credentials, lineage and affiliation
          are individually reviewed.
        </p>

        <button
          className="primary-button full-width"
          disabled
        >
          Applications not yet enabled
        </button>

      </div>

      <a
        className="secondary-button"
        href="#budokai"
      >
        Return to Budōkai
      </a>

    </section>
  );
}

/* =====================================================
   EDUCATIONAL LIBRARY
===================================================== */

function Library() {
  const sections = [
    {
      jp: "形",
      en: "Kata Folios",
      desc:
        "Illustrated technical studies and instructional materials."
    },
    {
      jp: "合気",
      en: "Aiki Studies",
      desc:
        "The study, cultivation and experimental practice of aiki."
    },
    {
      jp: "縁起",
      en: "Seito-ryū Engi",
      desc:
        "Founding narratives, traditions and transmission documents."
    }
  ];

  return (
    <section className="identity">

      <div className="jp gold">
        伝書
      </div>

      <h1>LIBRARY</h1>

      {sections.map(item => (
        <div
          className="panel library-panel"
          key={item.en}
        >
          <div className="jp gold">
            {item.jp}
          </div>

          <h2>{item.en}</h2>

          <p>{item.desc}</p>

          <small>
            Content access not yet enabled.
          </small>
        </div>
      ))}

      <a
        className="secondary-button"
        href="#account"
      >
        Return to Wallet
      </a>

    </section>
  );
}

/* =====================================================
   ACCOUNT HISTORY
===================================================== */

function History() {
  return (
    <section className="identity">

      <div className="jp gold">
        記録
      </div>

      <h1>ACCOUNT HISTORY</h1>

      <div className="panel">

        <p>
          Payment receipts, institutional
          relationships and entitlements
          will appear here.
        </p>

        <small>
          Transaction history services
          are not yet enabled.
        </small>

      </div>

      <a
        className="secondary-button"
        href="#account"
      >
        Return to Wallet
      </a>

    </section>
  );
}

/* =====================================================
   KI MUSUBI PARTICIPATION
===================================================== */

function KiMusubi() {
  return (
    <>
      <Musubi/>

      <div className="panel participation-panel">

        <div className="jp gold">
          気結び
        </div>

        <h2>Participation</h2>

        <p>
          Relationships, projects and
          contributions throughout
          the Seito-ryū community.
        </p>

        <a
          className="secondary-button"
          href="#budokai"
        >
          Holy City Budō Society
        </a>

        <a
          className="secondary-button"
          href="#patrons"
        >
          Ki Patron Society
        </a>

      </div>
    </>
  );
}

/* =====================================================
   APPLICATION ROUTES
===================================================== */

const VALID_ROUTES = new Set([
  "",
  "account",
  "kimusubi",
  "budokai",
  "patrons",
  "membership",
  "instructors",
  "library",
  "history"
]);

function getRoute() {
  const route =
    window.location.hash.slice(1);

  return VALID_ROUTES.has(route)
    ? route
    : "";
}

function ProtectedApplication({
  route,
  account,
  onEnter
}) {
  switch (route) {
    case "account":
      return <Account account={account}/>;

    case "kimusubi":
      return <KiMusubi/>;

    case "budokai":
      return <Budokai/>;

    case "patrons":
      return <Patrons/>;

    case "membership":
      return <Membership/>;

    case "instructors":
      return <Instructors/>;

    case "library":
      return <Library/>;

    case "history":
      return <History/>;

    default:
      return (
        <Dashboard
          account={account}
          onEnter={onEnter}
        />
      );
  }
}

/* =====================================================
   BOTTOM NAVIGATION
===================================================== */

function BottomNavigation({ route }) {
  const activeRoute =
    ["patrons", "library", "history"].includes(route)
      ? "account"
      : ["membership", "instructors"].includes(route)
        ? "budokai"
        : route;

  const links = [
    ["", "Home", "聖"],
    ["kimusubi", "Musubi", "気"],
    ["budokai", "Budōkai", "武"],
    ["account", "Wallet", "両"]
  ];

  return (
    <nav
      className="bottom-nav"
      aria-label="Application navigation"
    >
      {links.map(([id, label, jp]) => (
        <a
          href={id ? `#${id}` : "#"}
          key={id}
          className={
            activeRoute === id
              ? "selected"
              : ""
          }
          aria-current={
            activeRoute === id
              ? "page"
              : undefined
          }
        >
          <strong>{jp}</strong>
          <small>{label}</small>
        </a>
      ))}
    </nav>
  );
}

/* =====================================================
   FOOTER
===================================================== */

function Footer() {
  return (
    <footer>

      <div className="jp">
        合気産びの武
      </div>

      <p>
        Aiki Musubi no Bu
      </p>

      <em>
        A Spontaneous Martial Manifestation
        of Generative Aiki
      </em>

      <small>
        創流期 · Charleston · 2026
      </small>

    </footer>
  );
}

/* =====================================================
   ROOT APPLICATION

   Public landing page
          ↓
   Selected offering
          ↓
   Thirdweb sign-on
          ↓
   Authenticated destination

   UI-level gating only.
   Backend entitlement enforcement remains
   a separate implementation requirement.
===================================================== */

function App() {
  const account =
    useActiveAccount();

  const activeWallet =
    useActiveWallet();

  const reconnecting =
    useIsAutoConnecting();

  const {
    connect,
    isConnecting
  } = useConnectModal();

  const authenticated =
    Boolean(
      client &&
      account &&
      activeWallet?.id === wallets[0].id
    );

  const [route, setRoute] =
    useState(getRoute);

  const [error, setError] =
    useState("");

  const busy =
    isConnecting || reconnecting;

  const signInPending =
    useRef(false);

  useEffect(() => {
    document.title =
      "Seito-ryū | Ki Musubi";

    function update() {
      setRoute(getRoute());
    }

    window.addEventListener(
      "hashchange", update
    );

    return () =>
      window.removeEventListener(
        "hashchange", update
      );

  }, []);

  useEffect(() => {
    if (authenticated) {
      setError("");
      window.scrollTo(0, 0);
    }
  }, [authenticated, route]);

  function navigate(destination = "") {
    const next =
      VALID_ROUTES.has(destination)
        ? destination
        : "";

    setRoute(next);

    window.location.hash =
      next ? `#${next}` : "#";
  }

  async function enter(destination = route) {
    setError("");

    if (authenticated) {
      navigate(destination);
      return;
    }

    if (!client) {
      setError(
        "Sign-in is unavailable. " +
        "Thirdweb configuration is missing."
      );

      return;
    }

    if (busy || signInPending.current) {
      return;
    }

    signInPending.current = true;

    /* Preserve the selected offering
       through the authentication process. */

    navigate(destination);

    try {
      await connect({
        client,
        wallets,
        appMetadata: APP_METADATA,
        showAllWallets: false,
        setActive: true,
        title: "Seito-ryū",
        titleIcon: "/assets/seito-mon.png",
        size: "compact",
        theme: "dark"
      });

    } catch {
      setError(
        "Sign-in was cancelled or could not " +
        "be completed. You may try again."
      );

    } finally {
      signInPending.current = false;
    }
  }

  return (
    <div
      className={
        authenticated
          ? "seito-app authenticated"
          : "seito-app signed-out"
      }
    >
      <style>{CSS}</style>

      {client && (
        <AutoConnect
          client={client}
          wallets={wallets}
          appMetadata={APP_METADATA}
          timeout={15000}
        />
      )}

      <Header
        authenticated={authenticated}
        onSignIn={() => enter(route)}
        busy={busy}
      />

      {authenticated && (
        <ConnectedControl/>
      )}

      <main>
        {authenticated ? (
          <ProtectedApplication
            route={route}
            account={account}
            onEnter={enter}
          />
        ) : (
          <PublicHome
            onEnter={enter}
            onSignIn={() => enter(route)}
            busy={busy}
            reconnecting={reconnecting}
            error={error}
          />
        )}
      </main>

      <Footer/>

      {authenticated && (
        <BottomNavigation route={route}/>
      )}

    </div>
  );
}

/* =====================================================
   VISUAL SYSTEM
===================================================== */

const CSS = `

:root {
  color-scheme: dark;
  --bg: #02040e;
  --panel: #090f23;
  --ink: #eef5ff;
  --muted: #91a8cf;
  --gold: #ffe3a0;
  --line: #263658;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  min-height: 100%;
  width: 100%;
  background: var(--bg);
  color: var(--ink);
}

body {
  font-family: Arial, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  cursor: pointer;
}

button:disabled {
  cursor: default;
  opacity: .55;
}

.seito-app {
  min-height: 100dvh;
  background: var(--bg);
}

.seito-app.authenticated {
  padding-bottom: 90px;
}

/* HEADER */

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 16px;
  border-bottom: 1px solid var(--line);
  max-width: 850px;
  margin: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.brand img {
  width: 35px;
  height: 35px;
  object-fit: contain;
}

.brand-jp {
  font-family: Georgia, serif;
  font-size: 24px;
  letter-spacing: .12em;
}

.brand-en {
  font-size: 9px;
  letter-spacing: .17em;
  color: var(--muted);
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 10px;
  letter-spacing: .06em;
  color: var(--muted);
}

.header-signin {
  display: block;
  padding: 11px 12px;
  border: 1px solid #a68d55;
  background: #142443;
  border-radius: 4px;
  color: var(--gold);
  font-size: 10px;
  letter-spacing: .1em;
  white-space: nowrap;
}

/* MAIN */

main {
  max-width: 720px;
  margin: auto;
  padding: 12px 16px;
}

.energy-field {
  display: block;
  width: 100%;
  height: clamp(400px, 125vw, 570px);
}

.identity {
  text-align: center;
  padding: 12px 0 24px;
}

.jp {
  font-family: Georgia, serif;
  font-size: 32px;
}

.gold {
  color: var(--gold);
}

h1 {
  font-size: clamp(18px, 5vw, 30px);
  font-weight: 400;
  letter-spacing: .18em;
  margin: 14px 0;
}

h2 {
  font-size: 20px;
  font-weight: 400;
}

.motto {
  color: var(--gold);
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.55;
}

small {
  color: var(--muted);
}

/* MUSUBI NARRATIVE */

.musubi .identity {
  min-height: 240px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.musubi .motto {
  margin: 14px 0;
  max-width: 560px;
}

.stage-grid {
  display: grid;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.stage-grid button {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--muted);
  padding: 14px 2px;
  transition:
    border-color .4s,
    box-shadow .4s;
}

.stage-grid button strong {
  display: block;
  font-size: 19px;
  font-weight: 400;
  color: var(--ink);
  margin-bottom: 8px;
}

.stage-grid button small {
  font-size: 8px;
}

.stage-grid button.active {
  border-color: #dab66e;
  box-shadow: 0 0 15px #ffca3820;
}

.playback-control {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 12px 0 0;
}

.playback-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 14px;
  min-height: 32px;
  color: var(--muted);
  background: transparent;
  border: 0;
  font-size: 9px;
  letter-spacing: .17em;
  opacity: .75;
}

.playback-button:hover {
  color: var(--gold);
  opacity: 1;
}

/* OFFERINGS */

.offerings {
  margin-top: 24px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: #090e20;
  border-radius: 6px;
  padding: 0 15px;
}

.offering-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 23px 0;
  background: transparent;
  color: var(--ink);
  border: 0;
  border-bottom: 1px solid var(--line);
  text-align: left;
  transition: background .2s;
}

.offering-row:last-child {
  border-bottom: 0;
}

.offering-row:hover {
  background: #14203a;
}

.offering-jp {
  flex-shrink: 0;
  width: 69px;
  color: var(--gold);
  font-family: Georgia, serif;
  font-size: 19px;
}

.offering-copy {
  flex: 1;
  min-width: 0;
}

.offering-copy strong {
  display: block;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
}

.offering-copy small {
  display: block;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
  margin-top: 6px;
}

.offering-icons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  color: var(--muted);
  flex-shrink: 0;
}

.offering-icons svg:first-child {
  opacity: .75;
}

/* ACQUISITION */

.join-area {
  text-align: center;
  padding: 25px 0 10px;
}

.join-button {
  display: block;
  width: 100%;
  padding: 19px 12px;
  background:
    linear-gradient(
      135deg, #1b3159, #10203e
    );
  color: var(--gold);
  border: 1px solid #a68d55;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: .18em;
  transition: background .2s;
}

.join-button:hover {
  background: #20365e;
}

.auth-methods {
  margin-top: 16px;
  color: var(--muted);
  font-size: 9px;
  letter-spacing: .15em;
}

.auth-error {
  color: #ffc0a5;
  font-size: 12px;
  line-height: 1.7;
  margin: 16px auto;
  max-width: 350px;
}

/* ACCOUNT CONTROL */

.connected-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 720px;
  padding: 14px 16px;
  margin: auto;
  border-bottom: 1px solid var(--line);
}

.account-indicator {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--gold);
  font-size: 10px;
  letter-spacing: .1em;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #7bcba1;
  border-radius: 50%;
  box-shadow: 0 0 8px #7bcba155;
  flex-shrink: 0;
}

.wallet-status {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  color: #b6d9c6;
  font-size: 12px;
  margin: 22px 0 12px;
}

/* PATRON WORDMARK */

.patron-title {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: .35em;
  font-size: clamp(14px, 4vw, 25px);
  letter-spacing: .05em;
  margin: 14px auto 0;
}

.patron-word {
  display: flex;
  flex-direction: column;
}

.patron-word small {
  display: flex;
  justify-content: space-between;
  font-size: .48em;
  width: 100%;
  margin-top: 4px;
}

/* WALLET SUMMARY */

.wallet-summary {
  display: block;
  margin-top: 24px;
  text-align: center;
  border: 1px solid #7c663a;
  border-radius: 8px;
  padding: 26px 20px;
  background:
    radial-gradient(
      ellipse at top,
      #15213c,
      #090f23 70%
    );
}

.wallet-summary > .jp {
  font-size: 24px;
}

.summary-divider {
  height: 1px;
  background: var(--line);
  margin: 22px 0;
}

/* PANELS */

.panel {
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 8px;
  padding: 22px;
  margin: 14px 0;
}

.panel p {
  line-height: 1.7;
}

.gold-panel {
  border-color: #7c663a;
  background:
    linear-gradient(
      135deg, #131b30, #090f21
    );
}

.section-label {
  font-size: 11px;
  letter-spacing: .08em;
}

.balance {
  color: var(--gold);
  font-size: 45px;
  font-weight: 400;
  margin: 24px 0;
}

.balance-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  text-align: left;
  color: var(--muted);
  font-size: 13px;
}

.address {
  font-size: 12px;
  overflow-wrap: anywhere;
  color: var(--muted);
  line-height: 1.7;
  user-select: text;
}

.wallet-details {
  text-align: center;
  margin-top: 24px;
}

.denominations {
  display: grid;
  grid-template-columns:
    repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 16px 0;
}

.denominations > div {
  text-align: center;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--panel);
  padding: 18px 4px;
}

.denominations strong {
  display: block;
  font-size: 23px;
  color: var(--gold);
  font-family: Georgia, serif;
  font-weight: 400;
}

.denominations small {
  font-size: 9px;
  letter-spacing: .12em;
}

.denominations p {
  font-size: 12px;
  margin-bottom: 0;
}

/* ACCOUNT MENU */

.account-menu {
  padding: 0 14px;
  background: #090e20;
  border-radius: 6px;
}

.account-row {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 24px 0;
  border-bottom: 1px solid var(--line);
}

.account-row:last-child {
  border-bottom: 0;
}

.row-jp {
  color: var(--gold);
  flex-shrink: 0;
  width: 64px;
  font-family: Georgia, serif;
  font-size: 18px;
}

.account-copy {
  flex: 1;
}

.account-copy strong {
  display: block;
  font-size: 16px;
  font-weight: 500;
}

.account-copy small {
  display: block;
  font-size: 12px;
  line-height: 1.5;
  margin-top: 6px;
}

.account-chevron {
  color: var(--muted);
  flex-shrink: 0;
}

/* BUDŌKAI */

.feature-image {
  width: 100%;
  border-radius: 7px;
  margin: 20px 0;
}

/* MEMBERSHIP */

.membership-price {
  color: var(--gold);
  font-family: Georgia, serif;
  font-size: 48px;
  margin: 24px 0;
}

.membership-price small {
  font-size: 14px;
}

/* PATRONAGE */

.patron-panel {
  text-align: center;
  border-color: #7c663a;
  padding: 30px 20px;
}

.patron-goal {
  font-family: Georgia, serif;
  color: var(--gold);
  font-size: 56px;
  margin: 28px 0 12px;
}

/* LIBRARY AND PARTICIPATION */

.library-panel {
  padding: 28px 18px;
}

.participation-panel {
  margin-top: 26px;
  text-align: center;
}

/* BUTTONS */

.primary-button,
.secondary-button {
  display: block;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  text-align: center;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.4;
}

.primary-button {
  background: #142956;
  border: 1px solid #547bbf;
}

.secondary-button {
  background: transparent;
  border: 1px solid var(--line);
}

.full-width {
  width: 100%;
}

.fine {
  color: var(--muted);
  font-size: 11px;
  text-align: center;
  line-height: 1.6;
  margin: 22px 0;
}

/* FOOTER */

footer {
  max-width: 600px;
  margin: 20px auto 0;
  padding: 36px 24px;
  border-top: 1px solid var(--line);
  text-align: center;
  color: var(--muted);
}

footer .jp {
  color: var(--gold);
  font-size: 23px;
}

footer em {
  display: block;
  font-family: Georgia, serif;
  font-size: 15px;
  line-height: 1.5;
}

footer small {
  display: block;
  margin-top: 22px;
}

/* BOTTOM NAVIGATION */

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding:
    12px 8px
    calc(12px + env(safe-area-inset-bottom));
  background: #050a18f5;
  border-top: 1px solid var(--line);
  backdrop-filter: blur(16px);
}

.bottom-nav a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  color: var(--muted);
}

.bottom-nav strong {
  font-size: 22px;
  font-weight: 400;
}

.bottom-nav small {
  font-size: 10px;
}

.bottom-nav .selected,
.bottom-nav .selected small {
  color: var(--gold);
}

/* ACCESSIBILITY */

button:focus-visible,
a:focus-visible {
  outline: 2px solid #a5caff;
  outline-offset: 3px;
}

/* MOBILE */

@media (max-width: 380px) {

  .header {
    padding: 16px 12px;
  }

  .brand {
    gap: 8px;
  }

  .brand img {
    width: 30px;
    height: 30px;
  }

  .header-nav {
    gap: 8px;
  }

  .engi-link {
    font-size: 9px;
  }

  main {
    padding: 12px;
  }

  .offerings {
    padding: 0 12px;
  }

  .offering-jp {
    width: 58px;
    font-size: 17px;
  }

  .offering-copy strong {
    font-size: 14px;
  }

  .offering-icons {
    gap: 7px;
  }

  .musubi .identity {
    min-height: 255px;
  }

  .musubi h1 {
    font-size: 17px;
    letter-spacing: .14em;
  }

}

/* DESKTOP */

@media (min-width: 800px) {

  .offering-row {
    padding: 25px 12px;
  }

  .offering-jp {
    width: 100px;
    font-size: 24px;
  }

  .offering-copy strong {
    font-size: 17px;
  }

  .offering-copy small {
    font-size: 13px;
  }

}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}

`;

/* =====================================================
   APPLICATION MOUNT
===================================================== */

createRoot(
  document.getElementById("root")
).render(
  <ThirdwebProvider>
    <App/>
  </ThirdwebProvider>
);
