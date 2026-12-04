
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
   COLLECTIVE GENERATIVITY
   THIRDWEB AUTHENTICATION
   KI PATRON WALLET
===================================================== */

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
      options: [
        "email",
        "google",
        "passkey"
      ]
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
   RADIAL PLASMA 20

   Revised collective growth configuration.
===================================================== */

const TAU = Math.PI * 2;

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1,
  collectiveGrowth: 0.48,
  patronCount: 110
};

const AUTO_PLAY = {
  enabled: true,
  durations: [
    5000,
    6000,
    10000,
    12000
  ],
  manualPause: 15000
};

/* =====================================================
   FOUR STAGES OF AIKI MUSUBI
===================================================== */

const STAGES = [
  {
    jp: "気",
    en: "KI",
    meaning:
      "Created potential."
  },
  {
    jp: "気結び",
    en: "KI MUSUBI",
    meaning:
      "Energy entering relationship."
  },
  {
    jp: "合気産び",
    en: "AIKI MUSUBI",
    meaning:
      "Ai enters, harmonizing the energies, and their union becomes spontaneously generative."
  },
  {
    jp: "合気産び",
    en: "COLLECTIVE AIKI MUSUBI",
    meaning:
      "As the Ki of each patron joins in harmony, the collective energies grow, yielding ever greater fruit."
  }
];

/* =====================================================
   PUBLIC OFFERINGS
===================================================== */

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
   AIKI MUSUBI ENERGY FIELD

   Stage 0:
   Individual Ki.

   Stage 1:
   Ki enters relationship.

   Stage 2:
   Ai enters and harmonizes the energies.
   Spontaneous generativity emerges.

   Stage 3:
   Patron Ki enters the original two fields.
   The two fields grow progressively.
   Generative fruit becomes more abundant.

   No separate collective sphere.
   No physical glass spheres.
   No radial plasma filaments.
   No arrows.
   No connecting lines between golden motes.
   No Jin marker.
===================================================== */

function EnergyField({
  stage = 2,
  paused = false
}) {
  const canvas = useRef(null);
  const target = useRef(stage);
  const playbackPaused = useRef(paused);

  useEffect(() => {
    target.current = stage;
  }, [stage]);

  useEffect(() => {
    playbackPaused.current = paused;
  }, [paused]);

  useEffect(() => {
    const cv = canvas.current;
    const c = cv.getContext("2d");

    if (!c) return;

    let W = 340;
    let H = 440;
    let t = 0;
    let last = 0;
    let frame;
    let blend = target.current;
    let previousStage = target.current;

    let stageElapsed = 0;

    let growth =
      target.current === 3 ? 0 : 0;

    let aiEntrance =
      target.current === 2 ||
      target.current === 3
        ? 1
        : 0;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reduced = media.matches;

    function updateMotion(event) {
      reduced = event.matches;
    }

    if (media.addEventListener) {
      media.addEventListener(
        "change",
        updateMotion
      );
    } else {
      media.addListener(updateMotion);
    }

    const ice = "203,239,255";
    const indigo = "89,129,255";
    const gold = "255,214,100";

    const clamp = v =>
      Math.max(0, Math.min(1, v));

    const smooth = v => {
      const u = clamp(v);
      return u*u*(3-2*u);
    };

    const stars = Array.from(
      { length: 60 },
      () => ({
        a: Math.random() * TAU,
        u: Math.random(),
        v: 0.025 + Math.random() * 0.035
      })
    );

    /* Golden fruit.

       The first 46 motes belong to the
       original generative relationship.

       Additional motes gradually become
       visible as collective Ki is absorbed.
    */

    const seeds = Array.from(
      { length: 110 },
      (_, i) => ({
        a: i * 2.399963,
        p: Math.random(),
        v: 0.035 + Math.random() * 0.05,
        r: 0.7 + Math.random(),
        z: Math.random()
      })
    );

    /* Illustrative patron Ki.

       These are not actual patron counts.
       Every particle enters one of the
       original two energy fields.
    */

    const patrons = Array.from(
      { length: STYLE.patronCount },
      (_, i) => ({
        a: i * 2.399963,
        start:
          i / STYLE.patronCount * 9.1,
        duration:
          1.8 + (i % 6) * 0.15,
        side: i % 2,
        size:
          1.5 + (i % 5) * 0.38,
        curvature:
          i % 2 === 0 ? 1 : -1,
        kanji: i % 4 === 0
      })
    );

    function dot(x,y,r,color,opacity) {
      if (opacity <= 0) return;

      c.beginPath();

      c.arc(
        x,y,
        Math.max(0.1,r),
        0,TAU
      );

      c.fillStyle =
        `rgba(${color},${clamp(opacity)})`;

      c.fill();
    }

    function glow(x,y,r,color,opacity) {
      if (r < 0.1 || opacity <= 0) {
        return;
      }

      const g = c.createRadialGradient(
        x,y,0,x,y,r
      );

      g.addColorStop(
        0,
        `rgba(${color},${clamp(opacity)})`
      );

      g.addColorStop(
        0.3,
        `rgba(${color},${clamp(opacity*0.34)})`
      );

      g.addColorStop(
        1,
        `rgba(${color},0)`
      );

      c.fillStyle = g;

      c.fillRect(
        x-r,y-r,r*2,r*2
      );
    }

    function line(
      x1,y1,x2,y2,color,width
    ) {
      c.beginPath();
      c.moveTo(x1,y1);
      c.lineTo(x2,y2);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.lineCap = "round";
      c.stroke();
    }

    function drawKanji(
      x,y,size,color,opacity=1
    ) {
      c.save();

      c.globalCompositeOperation =
        "source-over";

      c.globalAlpha =
        clamp(opacity);

      c.textAlign = "center";
      c.textBaseline = "middle";

      c.font =
        `${size}px Georgia, serif`;

      c.shadowColor =
        `rgb(${color})`;

      c.shadowBlur =
        Math.max(4,size*0.25);

      c.fillStyle = "#f1f8ff";

      c.fillText(
        "気",
        x,y
      );

      c.restore();
    }

    /* =================================================
       PEARLESCENT RADIATION
    ================================================= */

    function pearlRing(
      X,Y,R,u,k,harmony
    ) {
      const r =
        R*(1.95+u*1.16);

      const fade =
        Math.sin(Math.PI*u) *
        STYLE.radiation *
        harmony;

      for (let j=0;j<144;j++) {
        const a = j/144*TAU;
        const b = (j+1)/144*TAU;

        const hue =
          (a/TAU*360+t*6+k*65)%360;

        const rr =
          r*(
            1+
            0.006*Math.sin(a*9+t*0.3)
          );

        const h =
          R*(
            0.12+
            0.17*Math.pow(
              0.5+
              0.5*Math.sin(
                a*7+t*0.4+k
              ),
              2
            )
          );

        const x =
          X+rr*Math.cos(a);

        const y =
          Y+rr*Math.sin(a);

        const x2 =
          X+(rr+h)*Math.cos(a);

        const y2 =
          Y+(rr+h)*Math.sin(a);

        const g =
          c.createLinearGradient(
            x,y,x2,y2
          );

        g.addColorStop(
          0,
          `hsla(${hue},95%,90%,${fade*0.7})`
        );

        g.addColorStop(
          0.3,
          `hsla(${hue},92%,82%,${fade*0.3})`
        );

        g.addColorStop(
          1,
          `hsla(${hue},90%,80%,0)`
        );

        line(
          x,y,x2,y2,g,
          Math.max(
            1.4,
            r*TAU/144*1.15
          )
        );

        c.beginPath();

        c.arc(
          X,Y,rr,a,b+0.008
        );

        c.strokeStyle =
          `hsla(${hue},90%,92%,${fade*0.65})`;

        c.lineWidth = 0.65;
        c.stroke();
      }
    }

    /* =================================================
       LIVING KI FIELD

       The luminous kanji is the center
       of the soft energy field.
    ================================================= */

    function ki(
      p,R,i,collectiveGrowth
    ) {
      const r =
        R*p.s;

      const color =
        i ? indigo : ice;

      c.save();

      c.globalCompositeOperation =
        "lighter";

      glow(
        p.x,p.y,
        r*1.25,
        color,
        0.25+0.1*collectiveGrowth
      );

      glow(
        p.x,p.y,
        r*0.72,
        color,
        0.29+0.12*collectiveGrowth
      );

      glow(
        p.x,p.y,
        r*0.2,
        ice,
        0.4
      );

      drawKanji(
        p.x,
        p.y+r*0.04,
        r*0.76,
        color
      );

      c.restore();
    }

    /* =================================================
       AI ENTERS

       Divine love descends from Heaven.

       The golden axis progressively enters
       the relationship and establishes the
       conditions for spontaneous generativity.
    ================================================= */

    function drawAiAxis(
      X,Y,R,entrance,harmony
    ) {
      if (entrance <= 0.001) {
        return;
      }

      const top = 42;
      const bottom = H-42;

      const axisLength =
        bottom-top;

      const beamLength =
        axisLength*entrance;

      const leadingY =
        top+beamLength;

      const axis =
        c.createLinearGradient(
          X,top,X,bottom
        );

      axis.addColorStop(
        0,
        "rgba(255,205,80,0)"
      );

      axis.addColorStop(
        0.08,
        "#ffd568"
      );

      axis.addColorStop(
        0.5,
        "#ffe7a6"
      );

      axis.addColorStop(
        0.92,
        "#ffd568"
      );

      axis.addColorStop(
        1,
        "rgba(255,205,80,0)"
      );

      c.save();

      c.globalCompositeOperation =
        "lighter";

      c.fillStyle = axis;

      c.shadowColor =
        "#ffc84d";

      c.shadowBlur = 17;

      c.globalAlpha =
        0.24*entrance;

      c.fillRect(
        X-3,
        top,
        6,
        beamLength
      );

      c.globalAlpha =
        entrance;

      c.fillRect(
        X-0.85,
        top,
        1.7,
        beamLength
      );

      c.restore();

      /* The entering light has a luminous
         leading point during its descent. */

      if (entrance < 0.995) {
        glow(
          X,
          leadingY,
          24,
          gold,
          0.75
        );

        dot(
          X,
          leadingY,
          2.8,
          "255,248,210",
          0.95
        );
      }

      glow(
        X,58,18,
        gold,
        0.55*entrance
      );

      dot(
        X,58,2.8,
        gold,
        entrance
      );

      const earthArrival =
        smooth(
          (entrance-0.8)/0.2
        );

      glow(
        X,H-58,18,
        gold,
        0.55*earthArrival
      );

      dot(
        X,H-58,2.8,
        gold,
        earthArrival
      );

      c.save();

      c.globalCompositeOperation =
        "source-over";

      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      c.fillStyle = "#ffe9ac";

      c.globalAlpha =
        entrance;

      c.font =
        "23px Georgia, serif";

      c.fillText(
        "天",X,25
      );

      c.font =
        "9px Georgia, serif";

      c.fillText(
        "HEAVEN",X,41
      );

      c.globalAlpha =
        earthArrival;

      c.font =
        "23px Georgia, serif";

      c.fillText(
        "地",X,H-10
      );

      c.font =
        "9px Georgia, serif";

      c.fillText(
        "EARTH",X,H-30
      );

      c.restore();
    }

    /* =================================================
       PATRON KI ENTERS THE ORIGINAL FIELDS
    ================================================= */

    function drawIncomingPatrons(
      X,Y,R,heads,elapsed
    ) {
      const edge =
        Math.hypot(W,H)*0.61;

      for (const patron of patrons) {
        const age =
          elapsed-patron.start;

        if (age < 0) continue;

        const progress =
          age/patron.duration;

        if (progress >= 1) {
          continue;
        }

        const u =
          clamp(progress);

        const targetHead =
          heads[patron.side];

        const color =
          patron.side
            ? indigo
            : ice;

        const sx =
          X+Math.cos(patron.a)*edge;

        const sy =
          Y+Math.sin(patron.a)*edge;

        const f =
          smooth(u);

        const bend =
          R*0.85 *
          Math.sin(Math.PI*u) *
          patron.curvature;

        const px =
          sx*(1-f) +
          targetHead.x*f +
          Math.cos(
            patron.a+Math.PI/2
          )*bend;

        const py =
          sy*(1-f) +
          targetHead.y*f +
          Math.sin(
            patron.a+Math.PI/2
          )*bend;

        const fadeIn =
          clamp(u*5);

        const fadeOut =
          clamp((1-u)*6);

        const opacity =
          fadeIn*fadeOut;

        const size =
          patron.size *
          (0.8+u*0.7);

        glow(
          px,py,
          size*4.5,
          color,
          opacity*0.6
        );

        if (patron.kanji) {
          drawKanji(
            px,py,
            size*3.4,
            color,
            opacity*0.92
          );
        } else {
          dot(
            px,py,
            size*0.48,
            color,
            opacity*0.92
          );

          dot(
            px,py,
            size*0.18,
            ice,
            opacity
          );
        }
      }

      /* Brief absorption flashes.

         Each arriving patron's Ki is
         absorbed into the moving field.
      */

      for (const patron of patrons) {
        const age =
          elapsed -
          patron.start -
          patron.duration;

        if (age < 0 || age > 0.3) {
          continue;
        }

        const p =
          heads[patron.side];

        const color =
          patron.side
            ? indigo
            : ice;

        const pulse =
          Math.sin(
            age/0.3*Math.PI
          );

        glow(
          p.x,p.y,
          R*0.65,
          color,
          pulse*0.16
        );
      }
    }

    /* =================================================
       GOLDEN GENERATIVE NUCLEUS
    ================================================= */

    function drawNucleus(
      X,Y,R,baseRadius,harmony,
      collectiveGrowth
    ) {
      if (harmony <= 0.001) {
        return;
      }

      const pulse =
        0.94+0.06*Math.sin(t*0.7);

      const intensity =
        1+collectiveGrowth*0.45;

      c.globalCompositeOperation =
        "lighter";

      glow(
        X,Y,R*0.72,
        gold,
        0.34*pulse*harmony*intensity
      );

      glow(
        X,Y,R*0.36,
        "255,184,38",
        0.88*pulse*harmony
      );

      glow(
        X,Y,R*0.19,
        "255,242,170",
        0.95*harmony
      );

      /* Increasing abundance of independent
         golden fruit. No connecting lines. */

      for (
        let i=0;
        i<seeds.length;
        i++
      ) {
        const p =
          seeds[i];

        const extra =
          i<46
            ? 1
            : smooth(
                collectiveGrowth*1.5 -
                (i-46)/(seeds.length-46)
              );

        if (extra<=0.001) {
          continue;
        }

        const u =
          (t*p.v+p.p)%1;

        const r =
          R*(
            0.13+
            u*(2.4+collectiveGrowth*0.18)
          );

        const a =
          p.a+
          u*0.65+
          t*0.02;

        const x =
          X+r*Math.cos(a);

        const y =
          Y+r*Math.sin(a)*
          (0.88+p.z*0.12);

        const f =
          Math.pow(
            Math.sin(u*Math.PI),
            0.8
          ) *
          harmony *
          extra;

        glow(
          x,y,
          4+p.r*2,
          gold,
          f*0.24
        );

        dot(
          x,y,
          p.r*(0.7+u*0.5),
          gold,
          f
        );
      }

      /* Three-dimensional golden sphere
         at the exact center. */

      const cr =
        baseRadius *
        0.15 *
        (1+collectiveGrowth*0.5) *
        pulse;

      const core =
        c.createRadialGradient(
          X-cr*0.32,
          Y-cr*0.36,
          0,
          X,Y,cr
        );

      core.addColorStop(
        0,"#fffdec"
      );

      core.addColorStop(
        0.25,"#fff0a4"
      );

      core.addColorStop(
        0.62,"#ffc83e"
      );

      core.addColorStop(
        1,"#e9a31a"
      );

      c.save();

      c.globalCompositeOperation =
        "source-over";

      c.globalAlpha =
        harmony;

      c.shadowColor =
        "#ffd45c";

      c.shadowBlur =
        17+collectiveGrowth*10;

      c.fillStyle =
        core;

      c.beginPath();

      c.arc(
        X,Y,cr,0,TAU
      );

      c.fill();

      c.restore();
    }

    /* =================================================
       MAIN ENERGY FIELD RENDERER
    ================================================= */

    function draw() {
      if (!W || !H) return;

      const X = W/2;
      const Y = H*0.48;

      /* Slightly more initial breathing room
         for the collective enlargement. */

      const baseRadius =
        Math.min(
          W*0.155,
          H*0.145
        );

      const join =
        clamp(blend);

      const harmony =
        clamp(blend-1);

      /* Collective Ki enlarges the original
         two fields instead of shrinking them
         into a separate spherical formation. */

      const fieldSize =
        baseRadius * (
          1+
          STYLE.collectiveGrowth*growth
        );

      const angle =
        t*0.58;

      c.globalCompositeOperation =
        "source-over";

      const bg =
        c.createRadialGradient(
          X,Y,0,
          X,Y,
          Math.max(W,H)*0.64
        );

      bg.addColorStop(
        0,"#0e1b46"
      );

      bg.addColorStop(
        0.56,"#050b21"
      );

      bg.addColorStop(
        1,"#02040e"
      );

      c.fillStyle = bg;

      c.fillRect(
        0,0,W,H
      );

      c.globalCompositeOperation =
        "lighter";

      /* Cosmic depth.
         No arrows or arrowheads. */

      for (const s of stars) {
        const u =
          ((s.u-t*s.v)%1+1)%1;

        const r =
          Math.hypot(W,H) *
          0.67 *
          Math.pow(u,1.6);

        const x =
          X+r*Math.cos(s.a);

        const y =
          Y+r*Math.sin(s.a);

        line(
          x,y,
          x+(1+u*5)*Math.cos(s.a),
          y+(1+u*5)*Math.sin(s.a),
          `rgba(${ice},${Math.sin(u*Math.PI)*0.14})`,
          0.6
        );
      }

      /* Pearlescent radiation grows
         with the original two fields. */

      if (harmony>0.001) {
        for (let k=0;k<3;k++) {
          pearlRing(
            X,Y,
            fieldSize,
            (t*0.045+k/3)%1,
            k,
            harmony
          );
        }
      }

      /* Ai enters before the nucleus
         fully manifests. */

      drawAiAxis(
        X,Y,
        fieldSize,
        aiEntrance,
        harmony
      );

      const tilt =
        1.13+
        0.08*Math.sin(t*0.05);

      /* Fields retain their original
         relationship as they enlarge. */

      const orbit =
        fieldSize *
        (1.6-0.6*harmony);

      function project(
        a,
        r=orbit
      ) {
        const z =
          r*Math.sin(a)*Math.cos(tilt);

        const s =
          520/(520-z);

        return {
          x:
            X+r*Math.cos(a)*s,

          y:
            Y+r*Math.sin(a)*
            Math.sin(tilt)*s,

          z,
          s
        };
      }

      /* =================================================
         TAPERED YIN-YANG GHOST TRAILS

         Trails enlarge with the Ki fields.
         Full outer-circumference trails retained.
      ================================================= */

      c.globalCompositeOperation =
        "lighter";

      for (let i=0;i<2;i++) {
        const color =
          i ? indigo : ice;

        for (let j=64;j>=1;j--) {
          const u =
            j/64;

          const rr =
            orbit+
            fieldSize*0.91 *
            Math.sin(u*Math.PI/2);

          const p =
            project(
              angle+i*Math.PI -
              u*Math.PI*STYLE.trails,
              rr
            );

          const size =
            fieldSize*(
              0.035+
              0.67*Math.pow(1-u,1.15)
            );

          const f =
            Math.pow(1-u,0.65) *
            STYLE.trails *
            join;

          glow(
            p.x,p.y,
            size*1.3,
            color,
            f*(0.09+growth*0.025)
          );

          if (j%2===0) {
            glow(
              p.x,p.y,
              size*0.65,
              ice,
              f*0.028
            );
          }
        }
      }

      /* The same two original Ki fields
         remain present throughout. */

      const pair =
        [0,1].map(i => {
          const p =
            project(
              angle+i*Math.PI
            );

          const fx =
            X+
            (i?1:-1)*baseRadius*1.2+
            Math.sin(t*0.2+i)*8;

          const fy =
            Y+
            (i?-1:1)*baseRadius*0.8+
            Math.cos(t*0.2+i)*8;

          return {
            x:
              fx+(p.x-fx)*join,

            y:
              fy+(p.y-fy)*join,

            z:
              p.z*join,

            s:
              1+(p.s-1)*join,

            i
          };
        });

      /* Patron Ki streams inward to the
         moving centers, not into a shell. */

      if (
        target.current===3 &&
        !reduced
      ) {
        drawIncomingPatrons(
          X,Y,
          fieldSize,
          pair,
          stageElapsed
        );
      }

      const sorted =
        [...pair].sort(
          (a,b)=>a.z-b.z
        );

      for (const p of sorted) {
        ki(
          p,
          fieldSize,
          p.i,
          growth
        );
      }

      /* Generativity follows Ai's entrance.

         As more patron Ki is absorbed,
         the nucleus enlarges and produces
         increasingly abundant golden fruit.
      */

      const generativity =
        harmony *
        smooth(
          (aiEntrance-0.42)/0.58
        );

      drawNucleus(
        X,Y,
        fieldSize,
        baseRadius,
        generativity,
        growth
      );

      c.globalCompositeOperation =
        "source-over";
    }

    /* =================================================
       RESPONSIVE CANVAS
    ================================================= */

    function resize() {
      W = cv.clientWidth;
      H = cv.clientHeight;

      if (!W || !H) return;

      const d =
        Math.min(
          window.devicePixelRatio||1,
          2
        );

      cv.width =
        Math.round(W*d);

      cv.height =
        Math.round(H*d);

      c.setTransform(
        d,0,0,d,0,0
      );

      draw();
    }

    /* =================================================
       ANIMATION AND STAGE TRANSITIONS
    ================================================= */

    function tick(now) {
      const dt =
        last
          ? Math.min(
              0.045,
              (now-last)/1000
            )
          : 0;

      last = now;

      const currentStage =
        target.current;

      const stageChanged =
        previousStage!==currentStage;

      if (stageChanged) {
        previousStage =
          currentStage;

        stageElapsed = 0;
      }

      if (reduced) {
        blend = currentStage;

        aiEntrance =
          currentStage>=2 ? 1 : 0;

        growth =
          currentStage===3 ? 1 : 0;

        draw();

      } else if (
        !playbackPaused.current ||
        stageChanged
      ) {
        t += dt*STYLE.speed;
        stageElapsed += dt;

        blend +=
          (currentStage-blend) *
          Math.min(1,dt*2);

        /* Ai descends during Aiki Musubi.
           The established axis remains during
           collective participation. */

        const aiTarget =
          currentStage>=2
            ? 1
            : 0;

        const aiSpeed =
          aiTarget>aiEntrance
            ? 0.65
            : 1.8;

        if (
          aiTarget>aiEntrance
        ) {
          aiEntrance =
            Math.min(
              1,
              aiEntrance+dt*aiSpeed
            );
        } else {
          aiEntrance +=
            (aiTarget-aiEntrance) *
            Math.min(1,dt*aiSpeed);
        }

        /* Growth is proportional to the
           illustrative patron Ki that has
           actually reached a field. */

        let targetGrowth = 0;

        if (currentStage===3) {
          let absorbed = 0;

          for (const patron of patrons) {
            if (
              stageElapsed >=
              patron.start+
              patron.duration
            ) {
              absorbed++;
            }
          }

          targetGrowth =
            absorbed/patrons.length;
        }

        growth +=
          (targetGrowth-growth) *
          Math.min(1,dt*2.2);

        draw();

      } else if (
        Math.abs(
          blend-currentStage
        )>0.001
      ) {
        /* Manual stage selection remains
           usable while playback is paused. */

        blend +=
          (currentStage-blend) *
          Math.min(1,dt*3);

        aiEntrance =
          currentStage>=2 ? 1 : 0;

        growth =
          currentStage===3 ? 1 : 0;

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

      if (media.removeEventListener) {
        media.removeEventListener(
          "change",
          updateMotion
        );
      } else {
        media.removeListener(
          updateMotion
        );
      }
    };

  },[]);

  return (
    <canvas
      ref={canvas}
      className="energy-field"
      aria-label={
        "Animated Aiki Musubi energy field. " +
        "Divine love enters and harmonizes two Ki fields. " +
        "Collective participation enlarges the fields " +
        "and increases their generative fruit."
      }
    />
  );
}

/* =====================================================
   ICONS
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

      <path
        d="M8 10V6a4 4 0 0 1 8 0v4"
      />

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

/* =====================================================
   KI PATRON WORDMARK
===================================================== */

function PatronTitle({ society=false }) {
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
   AUTOMATIC MUSUBI NARRATIVE

   Ki:                    5 seconds
   Ki Musubi:             6 seconds
   Aiki Musubi:          10 seconds
   Collective:           12 seconds

   Total:                33 seconds

   Manual selection:    15-second hold
===================================================== */

function Musubi() {
  const [stage,setStage] =
    useState(0);

  const [manualUntil,setManualUntil] =
    useState(0);

  const [paused,setPaused] =
    useState(false);

  const [reducedMotion,setReducedMotion] =
    useState(() =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    );

  const stageTimer =
    useRef(null);

  useEffect(() => {
    const media =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    function updatePreference(event) {
      setReducedMotion(
        event.matches
      );
    }

    if (media.addEventListener) {
      media.addEventListener(
        "change",
        updatePreference
      );

      return () => {
        media.removeEventListener(
          "change",
          updatePreference
        );
      };
    }

    media.addListener(
      updatePreference
    );

    return () => {
      media.removeListener(
        updatePreference
      );
    };
  },[]);

  /* Automatic stage progression. */

  useEffect(() => {
    clearTimeout(
      stageTimer.current
    );

    if (
      !AUTO_PLAY.enabled ||
      reducedMotion ||
      paused
    ) {
      return;
    }

    const remainingManualPause =
      Math.max(
        0,
        manualUntil-Date.now()
      );

    const delay =
      remainingManualPause>0
        ? remainingManualPause
        : AUTO_PLAY.durations[stage];

    stageTimer.current =
      setTimeout(() => {
        setManualUntil(0);

        setStage(current =>
          (current+1)%STAGES.length
        );
      },delay);

    return () => {
      clearTimeout(
        stageTimer.current
      );
    };

  },[
    stage,
    manualUntil,
    reducedMotion,
    paused
  ]);

  function selectStage(index) {
    clearTimeout(
      stageTimer.current
    );

    setManualUntil(
      Date.now()+AUTO_PLAY.manualPause
    );

    setStage(index);
  }

  function togglePlayback() {
    if (paused) {
      setManualUntil(0);
    }

    setPaused(
      current=>!current
    );
  }

  return (
    <section className="musubi">

      <EnergyField
        stage={stage}
        paused={paused}
      />

      <div className="identity">

        <div className="jp gold">
          {STAGES[stage].jp}
        </div>

        <h1>
          {STAGES[stage].en}
        </h1>

        <p className="motto">
          {STAGES[stage].meaning}
        </p>

      </div>

      <div className="stage-grid">
        {[
          "気",
          "気結び",
          "合気産び",
          "共"
        ].map((jp,i)=>(
          <button
            key={i}
            className={
              stage===i
                ? "active"
                : ""
            }
            onClick={
              ()=>selectStage(i)
            }
            aria-pressed={
              stage===i
            }
          >
            <strong>{jp}</strong>

            <small>
              {[
                "KI",
                "MUSUBI",
                "AIKI MUSUBI",
                "COLLECTIVE"
              ][i]}
            </small>
          </button>
        ))}
      </div>

      {!reducedMotion &&
        AUTO_PLAY.enabled && (
          <div className="playback-control">
            <button
              type="button"
              className="playback-button"
              onClick={togglePlayback}
              aria-pressed={paused}
              aria-label={
                paused
                  ? "Resume animation"
                  : "Pause animation"
              }
            >
              {paused ? (
                <svg
                  width="10"
                  height="12"
                  viewBox="0 0 10 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M1 0L10 6L1 12Z"/>
                </svg>
              ) : (
                <svg
                  width="10"
                  height="12"
                  viewBox="0 0 10 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="1"
                    width="2.5"
                    height="10"
                    rx=".5"
                  />

                  <rect
                    x="6.5"
                    y="1"
                    width="2.5"
                    height="10"
                    rx=".5"
                  />
                </svg>
              )}

              <span>
                {paused
                  ? "PLAY"
                  : "AUTO"}
              </span>
            </button>
          </div>
        )}

    </section>
  );
}

/* =====================================================
   OFFERINGS

   Public discovery.
   Thirdweb authentication required for entry.
===================================================== */

function OfferingsMenu({
  authenticated,
  onEnter,
  busy
}) {
  return (
    <section className="offerings">
      {OFFERINGS.map(item=>(
        <button
          className="offering-row"
          key={item.id}
          disabled={busy}
          onClick={
            ()=>onEnter(item.id)
          }
        >
          <span className="offering-jp">
            {item.jp}
          </span>

          <span className="offering-copy">
            <strong>
              {item.en}
            </strong>

            <small>
              {item.desc}
            </small>
          </span>

          <span className="offering-icons">
            {!authenticated && (
              <LockIcon/>
            )}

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
          <p
            className="fine"
            role="status"
          >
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
   CONNECTED ACCOUNT CONTROL
===================================================== */

function ConnectedControl() {
  return (
    <section className="connected-bar">

      <a
        className="account-indicator"
        href="#account"
      >
        <span className="status-dot"/>

        <span>
          KI PATRON WALLET
        </span>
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

function Dashboard({
  account,
  onEnter
}) {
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
            <small>
              ECONOMIC ACCOUNT
            </small>

            <h2 className="gold">
              気両 · KIRYŌ
            </h2>
          </div>

          <div className="balance">
            —
          </div>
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
   ACCOUNT MENU ROW
===================================================== */

function AccountRow({
  jp,
  en,
  desc,
  href
}) {
  return (
    <a
      className="account-row"
      href={href}
    >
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
  const [copyStatus,setCopyStatus] =
    useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(
        account.address
      );

      setCopyStatus(
        "Address copied."
      );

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

        <div className="balance">
          —
        </div>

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
          <p
            className="fine"
            role="status"
          >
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

      <p>
        Holy City Budō Society
      </p>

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
          As the Ki of each patron joins
          in harmony, the collective energies
          grow, yielding ever greater fruit.
        </p>
      </div>

      <EnergyField stage={3}/>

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

        <h2>
          10–15 members
        </h2>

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
  return (
    <section className="identity">

      <div className="jp gold">
        伝書
      </div>

      <h1>LIBRARY</h1>

      <div className="panel library-panel">
        <div className="jp gold">
          形
        </div>

        <h2>Kata Folios</h2>

        <p>
          Illustrated technical studies
          and instructional materials.
        </p>

        <small>
          Content access not yet enabled.
        </small>
      </div>

      <div className="panel library-panel">
        <div className="jp gold">
          合気
        </div>

        <h2>Aiki Studies</h2>

        <p>
          The study, cultivation and
          experimental practice of aiki.
        </p>

        <small>
          Content access not yet enabled.
        </small>
      </div>

      <div className="panel library-panel">
        <div className="jp gold">
          縁起
        </div>

        <h2>Seito-ryū Engi</h2>

        <p>
          Founding narratives, traditions
          and transmission documents.
        </p>

        <small>
          Content access not yet enabled.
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
   PROTECTED ROUTES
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
      return (
        <Account account={account}/>
      );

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
   AUTHENTICATED NAVIGATION
===================================================== */

function BottomNavigation({ route }) {
  const activeRoute =
    [
      "patrons",
      "library",
      "history"
    ].includes(route)
      ? "account"
      : [
          "membership",
          "instructors"
        ].includes(route)
        ? "budokai"
        : route;

  return (
    <nav
      className="bottom-nav"
      aria-label="Application navigation"
    >
      {[
        ["","Home","聖"],
        ["kimusubi","Musubi","気"],
        ["budokai","Budōkai","武"],
        ["account","Wallet","両"]
      ].map(([id,label,jp])=>(
        <a
          href={
            id ? `#${id}` : "#"
          }
          key={id}
          className={
            activeRoute===id
              ? "selected"
              : ""
          }
          aria-current={
            activeRoute===id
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

   Public discovery → Thirdweb sign-on
   → Selected offering → Persistent wallet.

   No protected application interface is
   rendered without an authenticated account.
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
      activeWallet?.id===wallets[0].id
    );

  const [route,setRoute] =
    useState(getRoute);

  const [error,setError] =
    useState("");

  const busy =
    isConnecting ||
    reconnecting;

  const signInPending =
    useRef(false);

  useEffect(() => {
    document.title =
      "Seito-ryū | Ki Musubi";

    function update() {
      setRoute(
        getRoute()
      );
    }

    window.addEventListener(
      "hashchange",
      update
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        update
      );
    };
  },[]);

  useEffect(() => {
    if (authenticated) {
      setError("");
      window.scrollTo(0,0);
    }
  },[
    authenticated,
    route
  ]);

  function navigate(
    destination=""
  ) {
    const next =
      VALID_ROUTES.has(destination)
        ? destination
        : "";

    setRoute(next);

    window.location.hash =
      next ? `#${next}` : "#";
  }

  async function enter(
    destination=route
  ) {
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

    if (
      busy ||
      signInPending.current
    ) {
      return;
    }

    signInPending.current =
      true;

    /* Preserve the intended destination
       through the authentication process. */

    navigate(destination);

    try {
      await connect({
        client,
        wallets,

        appMetadata:
          APP_METADATA,

        showAllWallets:
          false,

        setActive:
          true,

        title:
          "Seito-ryū",

        titleIcon:
          "/assets/seito-mon.png",

        size:
          "compact",

        theme:
          "dark"
      });

    } catch {
      setError(
        "Sign-in was cancelled or could not " +
        "be completed. You may try again."
      );

    } finally {
      signInPending.current =
        false;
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
        onSignIn={()=>enter(route)}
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
            onSignIn={()=>enter(route)}
            busy={busy}
            reconnecting={reconnecting}
            error={error}
          />
        )}
      </main>

      <Footer/>

      {authenticated && (
        <BottomNavigation
          route={route}
        />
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
  font-family: Arial,sans-serif;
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
  font-family: Georgia,serif;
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
  height: clamp(350px,110vw,540px);
}

.identity {
  text-align: center;
  padding: 12px 0 24px;
}

.jp {
  font-family: Georgia,serif;
  font-size: 32px;
}

.gold {
  color: var(--gold);
}

h1 {
  font-size: clamp(18px,5vw,30px);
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
  font-family: Georgia,serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.5;
}

small {
  color: var(--muted);
}

/* AUTOMATIC MUSUBI NARRATIVE */

.musubi .identity {
  min-height: 230px;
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
    repeat(4,minmax(0,1fr));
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

/* PLAYBACK */

.playback-control {
  display: flex;
  justify-content: center;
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

/* PUBLIC OFFERINGS */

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
  font-family: Georgia,serif;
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
  background: linear-gradient(
    135deg,#1b3159,#10203e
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

/* CONNECTED ACCOUNT */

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

/* KI PATRON WORDMARK */

.patron-title {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: .35em;
  font-size: clamp(14px,4vw,25px);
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
  background: radial-gradient(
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

/* ACCOUNT PANELS */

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
  background: linear-gradient(
    135deg,#131b30,#090f21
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
    repeat(3,minmax(0,1fr));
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
  font-family: Georgia,serif;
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
  font-family: Georgia,serif;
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
  font-family: Georgia,serif;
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
  font-family: Georgia,serif;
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
  font-family: Georgia,serif;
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
  grid-template-columns:
    repeat(4,1fr);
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

/* RESPONSIVE */

@media (max-width:380px) {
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
    min-height: 250px;
  }

  .musubi h1 {
    font-size: 17px;
    letter-spacing: .14em;
  }
}

@media (min-width:800px) {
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

@media (prefers-reduced-motion:reduce) {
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
