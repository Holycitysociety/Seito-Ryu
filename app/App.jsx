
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

   UNIVERSAL AIKI MUSUBI VISUALIZATION

   HOLY CITY BUDŌKAI EDITION

   気
   気結び
   合気産び
   聖都合気武道会
===================================================== */

/* =====================================================
   PAGE MANIFESTATION

   Change this single setting to configure
   the final manifestation of the visualization.

   seito
   seitoryu
   budokai
   suenaka
   patrons
===================================================== */

const DEFAULT_MANIFESTATION = "budokai";

const MANIFESTATIONS = {
  seito: {
    jp: "聖都",
    en: "SEITO",
    sub: "HOLY CITY",
    controlJP: "聖都",
    controlEN: "SEITO",
    meaning:
      "Through collective Aiki Musubi, a sacred space emerges, expands and bears fruit."
  },

  seitoryu: {
    jp: "聖都流",
    en: "SEITO-RYŪ",
    sub: "HOLY CITY TRADITION",
    controlJP: "聖都流",
    controlEN: "SEITO-RYŪ",
    meaning:
      "Through collective Aiki Musubi, a living martial tradition emerges, expands and bears fruit."
  },

  budokai: {
    jp: "聖都合気武道会",
    en: "SEITO AIKI BUDŌKAI",
    sub: "HOLY CITY BUDŌ SOCIETY",
    controlJP: "武道会",
    controlEN: "BUDŌKAI",
    meaning:
      "Through collective Aiki Musubi, a sacred space emerges, expands and bears fruit."
  },

  suenaka: {
    jp: "末中系師範会",
    en: "SUENAKA-KEI SHIHANKAI",
    sub: "SUENAKA LINEAGE",
    controlJP: "師範会",
    controlEN: "SHIHANKAI",
    meaning:
      "Through collective Aiki Musubi, the teachings of a martial lineage are preserved, cultivated and transmitted."
  },

  patrons: {
    jp: "後援",
    en: "KI PATRON SOCIETY",
    sub: "",
    controlJP: "後援",
    controlEN: "PATRONS",
    meaning:
      "Through collective Aiki Musubi, individual contributions become the fruit of a shared undertaking."
  }
};

/* =====================================================
   THIRDWEB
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
   RADIAL PLASMA 20

   Approved visual settings.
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
  return u*u*(3-2*u);
};

const lerp = (a,b,t) =>
  a+(b-a)*t;

const random = i => {
  const n =
    Math.sin(i*127.1+311.7) *
    43758.5453;

  return n-Math.floor(n);
};

/* =====================================================
   FOUR STAGES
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
    jp: "合気産び",
    en: "AIKI MUSUBI",
    meaning:
      "Ai enters, harmonizing energies, which become spontaneously generative.",
    duration: 14
  },
  {
    jp: "合気産び",
    en: "COLLECTIVE AIKI MUSUBI",
    meaning:
      "As each patron’s Ki enters the generative center, the common field expands, encompassing the whole and bearing ever greater fruit.",
    duration: 15
  }
];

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
   AIKI MUSUBI CHOREOGRAPHY

   Heaven
     ↓
   Golden Musubi sphere
     ↓
   Second 合
     ↓
   合気結び
     ↓
   合気産び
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
    elapsed/C.descentEnd
  );

  const nucleus = smooth(
    (elapsed-C.descentEnd)/
    (C.sphereFormEnd-C.descentEnd)
  );

  const absorption = smooth(
    (elapsed-C.descentEnd)/0.65
  );

  const descendingOpacity =
    smooth(elapsed/0.35) *
    (1-absorption);

  const relayBirth = smooth(
    (elapsed-C.relayBirthStart)/
    (C.relayStart-C.relayBirthStart)
  );

  const relay = smooth(
    (elapsed-C.relayStart)/
    (C.relayEnd-C.relayStart)
  );

  const landing = smooth(
    (elapsed-C.relayEnd)/
    (C.landingEnd-C.relayEnd)
  );

  const slot = smooth(
    (elapsed-5.5)/1.1
  );

  const kiPulse =
    smooth(
      (elapsed-C.kiPulseStart)/0.3
    ) *
    (1-smooth((elapsed-7.35)/0.45));

  const muFocus =
    smooth(
      (elapsed-C.muFocusStart)/0.45
    ) *
    (1-smooth(
      (elapsed-C.transmutationEnd)/0.9
    ));

  const transmutation = smooth(
    (elapsed-C.transmutationStart)/
    (
      C.transmutationEnd-
      C.transmutationStart
    )
  );

  const finalGold = smooth(
    (elapsed-C.transmutationEnd)/
    (C.settledEnd-C.transmutationEnd)
  );

  const generativity = smooth(
    (elapsed-8.2)/2.4
  );

  const centerPulse =
    smooth((elapsed-3)/0.55) *
    (1-smooth((elapsed-4.2)/0.6));

  const releasePulse =
    smooth((elapsed-4.4)/0.3) *
    (1-smooth((elapsed-4.7)/0.55));

  return {
    descent,
    nucleus,
    absorption,
    relayBirth,
    relay,
    landing,
    slot,
    kiPulse,
    muFocus,
    transmutation,
    finalGold,
    generativity,
    centerPulse,
    releasePulse,

    harmony:
      smooth((elapsed-3)/1.2),

    axis:
      smooth(elapsed/4.2),

    descendingOpacity,

    relayOpacity:
      relayBirth*(1-landing)
  };
}

/* =====================================================
   COLLECTIVE AIKI MUSUBI

   Each individual Ki enters the center.

   The sphere grows according to the number
   of absorbed illustrative patron Ki.

   Once the common sphere encompasses
   the original fields, the institutional
   manifestation begins to emerge.

   The title and sphere share the SAME
   calculation of collective growth.
===================================================== */

const PATRONS = Array.from(
  {length:STYLE.patronCount},
  (_,i)=>({
    start:
      Math.floor(i/3)*0.19+
      random(i+10)*0.24,

    duration:
      2+random(i+30)*1.6,

    angle:
      random(i+50)*TAU,

    radius:
      0.54+random(i+70)*0.19,

    depth:
      (random(i+90)-0.5)*1.3,

    bend:
      (0.35+random(i+110)*0.9)*
      (i%2===0?1:-1),

    size:
      1.3+random(i+130)*1.5,

    side:i%2,
    symbol:i%3===0
  })
);

const COLLECTIVE = {
  entryDelay: 0.6,

  /* Society emerges only after
     substantial collective expansion. */

  manifestationStart: 0.82,
  manifestationEnd: 0.97
};

function collectivePhase(
  elapsed,
  reduced=false
) {
  const patronElapsed =
    elapsed-COLLECTIVE.entryDelay;

  let absorbed=0;

  for (const p of PATRONS) {
    const arrival=
      patronElapsed-
      p.start-
      p.duration;

    absorbed+=smooth(arrival/0.35);
  }

  const growth=reduced
    ? 1
    : clamp(absorbed/PATRONS.length);

  const emergence=smooth(
    (
      growth-
      COLLECTIVE.manifestationStart
    )/
    (
      COLLECTIVE.manifestationEnd-
      COLLECTIVE.manifestationStart
    )
  );

  return {
    patronElapsed,
    absorbed,
    growth,
    emergence,

    manifestationPulse:
      Math.sin(emergence*Math.PI),

    fulfillment:
      smooth((growth-0.97)/0.03)
  };
}

/* =====================================================
   SHARED NARRATIVE CLOCK
===================================================== */

function useNarrative({
  initialStage=0,
  sequence=true
}={}) {
  const [reducedMotion,setReducedMotion] =
    useState(() =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    );

  const clock=useRef({
    stage:initialStage,

    elapsed:reducedMotion
      ? STAGES[initialStage].duration
      : 0,

    time:0,
    paused:false,
    manual:false,
    reduced:reducedMotion
  });

  const [view,setView]=useState({
    stage:initialStage,
    elapsed:clock.current.elapsed,
    paused:false
  });

  function publish() {
    const s=clock.current;

    /* Both linguistic transformations
       receive the shared animation time. */

    const elapsed=
      s.stage>=2
        ? Math.floor(s.elapsed*30)/30
        : 0;

    setView(previous =>
      previous.stage===s.stage &&
      previous.elapsed===elapsed &&
      previous.paused===s.paused
        ? previous
        : {
            stage:s.stage,
            elapsed,
            paused:s.paused
          }
    );
  }

  function selectStage(stage) {
    const s=clock.current;

    s.stage=stage;
    s.manual=true;

    s.elapsed=
      s.reduced || s.paused
        ? STAGES[stage].duration
        : 0;

    publish();
  }

  function togglePlayback() {
    clock.current.paused =
      !clock.current.paused;

    publish();
  }

  function replay() {
    const s=clock.current;

    s.stage=initialStage;

    s.elapsed=s.reduced
      ? STAGES[initialStage].duration
      : 0;

    s.time=0;
    s.manual=false;
    s.paused=false;

    publish();
  }

  useEffect(()=>{
    const media=window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function update() {
      clock.current.reduced=media.matches;
      setReducedMotion(media.matches);

      if (media.matches) {
        clock.current.elapsed =
          STAGES[clock.current.stage].duration;
      }

      publish();
    }

    update();

    if (media.addEventListener) {
      media.addEventListener("change",update);

      return ()=>
        media.removeEventListener("change",update);
    }

    media.addListener(update);

    return ()=>
      media.removeListener(update);

  },[]);

  useEffect(()=>{
    let frame;
    let previousTime=0;

    function tick(now) {
      const dt=previousTime
        ? Math.min(
            0.05,
            (now-previousTime)/1000
          )
        : 0;

      previousTime=now;

      const s=clock.current;

      if (!s.paused && !s.reduced) {
        s.time+=dt;
        s.elapsed+=dt;

        const duration=
          STAGES[s.stage].duration;

        const hold=s.manual
          ? Math.max(
              duration,
              AUTO_PLAY.manualHold
            )
          : duration;

        if (s.elapsed>=hold) {
          if (sequence && AUTO_PLAY.enabled) {
            s.stage=
              (s.stage+1)%STAGES.length;

            s.elapsed=0;
            s.manual=false;
          } else {
            s.elapsed=duration;
          }
        }

        publish();
      }

      frame=requestAnimationFrame(tick);
    }

    frame=requestAnimationFrame(tick);

    return ()=>
      cancelAnimationFrame(frame);

  },[sequence]);

  return {
    clock,
    stage:view.stage,
    elapsed:view.elapsed,
    paused:view.paused,
    reducedMotion,
    selectStage,
    togglePlayback,
    replay
  };
}

/* =====================================================
   UNIVERSAL ENERGY FIELD
===================================================== */

function EnergyField({clock}) {
  const canvas=useRef(null);

  useEffect(()=>{
    const cv=canvas.current;
    const c=cv.getContext("2d");

    if (!c) return;

    let W=340;
    let H=440;
    let frame;
    let lastSignature="";

    const stars=Array.from(
      {length:70},
      (_,i)=>({
        a:i*2.399963,
        u:random(i+400),
        v:0.02+random(i+500)*0.04
      })
    );

    const seeds=Array.from(
      {length:144},
      (_,i)=>({
        a:i*2.399963,
        p:random(i+800),
        v:0.035+random(i+900)*0.05,
        size:0.7+random(i+950),
        depth:random(i+980)
      })
    );

    /* DRAWING PRIMITIVES */

    function glow(x,y,r,color,opacity) {
      if (r<0.1 || opacity<=0.001) return;

      const g=c.createRadialGradient(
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

      c.fillStyle=g;

      c.fillRect(
        x-r,y-r,r*2,r*2
      );
    }

    function dot(x,y,r,color,opacity) {
      if (opacity<=0.001) return;

      c.beginPath();

      c.arc(
        x,y,Math.max(0.1,r),0,TAU
      );

      c.fillStyle=
        `rgba(${color},${clamp(opacity)})`;

      c.fill();
    }

    function line(
      x1,y1,x2,y2,color,width
    ) {
      c.beginPath();
      c.moveTo(x1,y1);
      c.lineTo(x2,y2);
      c.strokeStyle=color;
      c.lineWidth=width;
      c.lineCap="round";
      c.stroke();
    }

    function glyph(
      value,x,y,size,color,
      opacity=1,
      blur=0,
      font="Georgia, serif"
    ) {
      if (opacity<=0.001) return;

      c.save();

      c.globalCompositeOperation=
        "source-over";

      c.globalAlpha=clamp(opacity);
      c.textAlign="center";
      c.textBaseline="middle";
      c.font=`${size}px ${font}`;

      c.fillStyle=color;
      c.shadowColor=color;
      c.shadowBlur=blur;

      c.fillText(value,x,y);

      c.restore();
    }

    /* =================================================
       COSMIC BACKGROUND
    ================================================= */

    function drawBackground(X,Y,t) {
      c.globalCompositeOperation=
        "source-over";

      const bg=c.createRadialGradient(
        X,Y,0,
        X,Y,Math.max(W,H)*0.72
      );

      bg.addColorStop(0,"#0e1b46");
      bg.addColorStop(0.56,"#050b21");
      bg.addColorStop(1,"#02040e");

      c.fillStyle=bg;
      c.fillRect(0,0,W,H);

      c.globalCompositeOperation=
        "lighter";

      for (const s of stars) {
        const u=
          ((s.u-t*s.v)%1+1)%1;

        const r=
          Math.hypot(W,H)*
          0.67*
          Math.pow(u,1.6);

        const x=X+r*Math.cos(s.a);
        const y=Y+r*Math.sin(s.a);

        line(
          x,y,
          x+(1+u*5)*Math.cos(s.a),
          y+(1+u*5)*Math.sin(s.a),
          `rgba(${ICE},${Math.sin(u*Math.PI)*0.14})`,
          0.6
        );
      }
    }

    /* =================================================
       HEAVEN–EARTH AXIS
    ================================================= */

    function drawAxis(X,entrance) {
      if (entrance<=0.001) return;

      const top=44;
      const bottom=H-44;

      const length=
        Math.max(0,bottom-top)*entrance;

      const g=c.createLinearGradient(
        X,top,X,bottom
      );

      g.addColorStop(
        0,"rgba(255,205,80,0)"
      );

      g.addColorStop(0.08,"#ffd568");
      g.addColorStop(0.5,"#ffe7a6");
      g.addColorStop(0.92,"#ffd568");

      g.addColorStop(
        1,"rgba(255,205,80,0)"
      );

      c.save();

      c.globalCompositeOperation=
        "lighter";

      c.fillStyle=g;
      c.shadowColor="#ffc84d";
      c.shadowBlur=17;

      c.globalAlpha=0.24;
      c.fillRect(X-3,top,6,length);

      c.globalAlpha=1;
      c.fillRect(X-0.85,top,1.7,length);

      c.restore();

      glow(
        X,58,18,GOLD,
        0.55*entrance
      );

      dot(
        X,58,2.8,GOLD,
        entrance
      );

      const earth=
        smooth((entrance-0.8)/0.2);

      glow(
        X,H-58,18,GOLD,
        0.55*earth
      );

      dot(
        X,H-58,2.8,GOLD,
        earth
      );

      glyph(
        "天",X,20,23,
        "#ffe9ac",entrance,4
      );

      glyph(
        "HEAVEN",X,39,9,
        "#ffe9ac",entrance,0,
        "Arial, sans-serif"
      );

      glyph(
        "地",X,H-17,23,
        "#ffe9ac",earth,4
      );

      glyph(
        "EARTH",X,H-37,9,
        "#ffe9ac",earth,0,
        "Arial, sans-serif"
      );
    }

    /* =================================================
       FIRST AI DESCENDS FROM HEAVEN
    ================================================= */

    function drawDescendingAi(X,Y,trans) {
      const opacity=
        trans.descendingOpacity;

      if (opacity<=0.001) return;

      const y=
        48+(Y-48)*trans.descent;

      const baseSize=
        Math.min(43,W*0.12);

      const size=
        baseSize*(1-0.65*trans.absorption);

      c.globalCompositeOperation=
        "lighter";

      glow(
        X,y,
        52*(1-0.35*trans.absorption),
        GOLD,
        0.65*opacity
      );

      glyph(
        "合",X,y,
        size,
        "#ffe3a0",
        opacity,
        22
      );
    }

    /* =================================================
       PEARLESCENT RADIATION
    ================================================= */

    function pearlRing(
      X,Y,R,u,k,opacity,t
    ) {
      const radius=
        R*(1.95+u*1.16);

      const fade=
        Math.sin(Math.PI*u)*
        STYLE.radiation*
        opacity;

      if (fade<=0.001) return;

      for (let j=0;j<120;j++) {
        const a=j/120*TAU;
        const b=(j+1)/120*TAU;

        const hue=
          (a/TAU*360+t*6+k*65)%360;

        const rr=
          radius*(
            1+0.006*Math.sin(a*9+t*0.3)
          );

        const height=
          R*(
            0.12+
            0.17*Math.pow(
              0.5+
              0.5*Math.sin(a*7+t*0.4+k),
              2
            )
          );

        const x=X+rr*Math.cos(a);
        const y=Y+rr*Math.sin(a);

        const x2=
          X+(rr+height)*Math.cos(a);

        const y2=
          Y+(rr+height)*Math.sin(a);

        const g=c.createLinearGradient(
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
            radius*TAU/120*1.15
          )
        );

        c.beginPath();
        c.arc(X,Y,rr,a,b+0.008);

        c.strokeStyle=
          `hsla(${hue},90%,92%,${fade*0.65})`;

        c.lineWidth=0.65;
        c.stroke();
      }
    }

    /* =================================================
       GOLDEN MUSUBI SPHERE

       One sphere throughout the narrative.

       Initially generated by Ai.

       Subsequently enlarged by the
       participation of individual Ki.
    ================================================= */

    function sphereRadius(R,growth) {
      return R*(
        0.15+
        (STYLE.sphereFinalRadius-0.15)*
        growth
      );
    }

    function drawGoldenSphere(
      X,Y,R,growth,opacity,t,
      formation=1
    ) {
      if (
        opacity<=0.001 ||
        formation<=0.001
      ) return;

      const pulse=
        0.99+0.01*Math.sin(t*0.7);

      const radius=
        sphereRadius(R,growth)*
        pulse*
        formation;

      const transparency=
        1-0.88*smooth(growth*2);

      c.globalCompositeOperation=
        "lighter";

      glow(
        X,Y,radius*1.28,
        GOLD,
        (0.22+growth*0.14)*opacity
      );

      const sphere=
        c.createRadialGradient(
          X-radius*0.23,
          Y-radius*0.28,
          0,
          X,Y,radius
        );

      sphere.addColorStop(
        0,
        `rgba(255,252,224,${0.98*transparency*opacity})`
      );

      sphere.addColorStop(
        0.25,
        `rgba(255,237,153,${0.95*transparency*opacity})`
      );

      sphere.addColorStop(
        0.65,
        `rgba(255,198,48,${0.8*transparency*opacity})`
      );

      sphere.addColorStop(
        0.88,
        `rgba(255,207,97,${(0.7*transparency+growth*0.06)*opacity})`
      );

      sphere.addColorStop(
        0.96,
        `rgba(255,223,143,${(0.6*transparency+growth*0.12)*opacity})`
      );

      sphere.addColorStop(
        1,
        `rgba(255,210,103,${0.5*transparency*(1-growth)*opacity})`
      );

      c.save();

      c.beginPath();
      c.arc(X,Y,radius,0,TAU);

      c.fillStyle=sphere;
      c.shadowColor="#ffd45c";
      c.shadowBlur=15+growth*12;

      c.fill();
      c.restore();

      glow(
        X,Y,
        Math.max(R*0.2,radius*0.65),
        GOLD,
        0.2*growth*opacity
      );
    }

    /* =================================================
       INDIVIDUAL PATRON KI

       Independent organic trajectories.

       Each enters the original golden center.

       No fixed whirlpool.
       No separate constellation.
    ================================================= */

    function drawPatrons(
      X,Y,R,elapsed
    ) {
      const active=[];

      for (const p of PATRONS) {
        const u=
          (elapsed-p.start)/p.duration;

        if (u<0 || u>=1) continue;

        function position(v) {
          const f=smooth(v);

          const outer=
            Math.min(W,H)*p.radius;

          const r=outer*(1-f);

          const a=
            p.angle+p.bend*f+0.35*f*f;

          const z=
            R*p.depth*(1-f);

          const s=520/(520-z);

          return {
            x:X+r*Math.cos(a)*s,

            y:Y+(
              r*Math.sin(a)*0.94-z*0.23
            )*s,

            z,
            s
          };
        }

        active.push({
          patron:p,
          u,
          point:position(u),
          position
        });
      }

      active.sort(
        (a,b)=>a.point.z-b.point.z
      );

      for (const item of active) {
        const {
          patron:p,
          u,
          point:q,
          position
        }=item;

        const color=
          p.side?INDIGO:ICE;

        const fade=
          clamp(u*7)*
          smooth((1-u)*7);

        const size=p.size*q.s;

        c.globalCompositeOperation=
          "lighter";

        for (let j=6;j>=1;j--) {
          const v=u-j*0.016;

          if (v<=0) continue;

          const old=position(v);

          glow(
            old.x,old.y,
            size*(2-j*0.13),
            color,
            fade*0.12*(1-j/7)
          );
        }

        glow(
          q.x,q.y,size*4.5,
          color,fade*0.65
        );

        if (p.symbol) {
          glyph(
            "気",q.x,q.y,
            size*4,
            "#f1f8ff",fade,6
          );
        } else {
          dot(
            q.x,q.y,size*0.7,
            color,fade
          );

          dot(
            q.x,q.y,size*0.23,
            ICE,fade
          );
        }
      }

      /* Individual absorption pulses. */

      for (const p of PATRONS) {
        const age=
          elapsed-p.start-p.duration;

        if (age<0 || age>0.3) continue;

        glow(
          X,Y,R*0.65,GOLD,
          Math.sin(age/0.3*Math.PI)*0.08
        );
      }
    }

    /* =================================================
       GOLDEN FRUIT
    ================================================= */

    function drawFruit(
      X,Y,R,growth,opacity,t
    ) {
      if (opacity<=0.001) return;

      c.globalCompositeOperation=
        "lighter";

      for (let i=0;i<seeds.length;i++) {
        const p=seeds[i];

        const extra=i<46
          ? 1
          : smooth(
              growth*2-
              (i-46)/(seeds.length-46)
            );

        const u=(t*p.v+p.p)%1;

        const a=
          p.a+u*0.65+t*0.02;

        const r=
          R*(
            0.13+
            u*(2.4+growth*0.65)
          );

        const x=X+r*Math.cos(a);

        const y=
          Y+
          r*Math.sin(a)*
          (0.88+p.depth*0.12);

        const f=
          Math.pow(
            Math.sin(u*Math.PI),
            0.8
          )*
          opacity*
          extra;

        glow(
          x,y,4+p.size*2,
          GOLD,f*0.25
        );

        dot(
          x,y,
          p.size*(0.7+u*0.5),
          GOLD,f
        );
      }
    }

    /* =================================================
       LIVING ENERGY FIELD
    ================================================= */

    function drawLivingField({
      X,
      Y,
      t,
      join=1,
      harmony=1,
      generativity=1,
      nucleus=generativity,
      axis=1,
      growth=0,
      patronElapsed=-1,
      reduced=false,
      trans=null,
      collective=null
    }) {
      const R=
        Math.min(
          W*0.165,
          H*0.145
        );

      const angle=t*0.58;

      const tilt=
        1.13+
        0.08*Math.sin(t*0.05);

      const orbit=
        R*(1.6-0.6*harmony);

      function project(a,r=orbit) {
        const z=
          r*Math.sin(a)*Math.cos(tilt);

        const s=520/(520-z);

        return {
          x:X+r*Math.cos(a)*s,

          y:
            Y+
            r*Math.sin(a)*
            Math.sin(tilt)*s,

          z,
          s
        };
      }

      c.globalCompositeOperation=
        "lighter";

      /* Expanded sphere behind the Ki. */

      if (growth>0.001) {
        drawGoldenSphere(
          X,Y,R,growth,nucleus,t
        );
      }

      /* Pearlescent radiation. */

      if (harmony>0.001) {
        for (let k=0;k<3;k++) {
          pearlRing(
            X,Y,
            R*(1+growth*0.14),
            (t*0.045+k/3)%1,
            k,harmony,t
          );
        }
      }

      drawAxis(X,axis);

      /* Original circumference trails. */

      c.globalCompositeOperation=
        "lighter";

      for (let i=0;i<2;i++) {
        const color=i?INDIGO:ICE;

        for (let j=76;j>=1;j--) {
          const u=j/76;

          const rr=
            orbit+
            R*0.91*
            Math.sin(u*Math.PI/2);

          const p=project(
            angle+i*Math.PI-
            u*Math.PI*STYLE.trails,
            rr
          );

          const size=
            R*(
              0.035+
              0.67*Math.pow(1-u,1.15)
            );

          const f=
            Math.pow(1-u,0.65)*
            STYLE.trails*
            join;

          glow(
            p.x,p.y,size*1.3,
            color,f*0.09
          );

          if (j%2===0) {
            glow(
              p.x,p.y,size*0.65,
              ICE,f*0.028
            );
          }
        }
      }

      /* The two original Ki centers. */

      const pair=[0,1].map(i=>{
        const p=project(
          angle+i*Math.PI
        );

        const fx=
          X+
          (i?1:-1)*R*1.2+
          Math.sin(t*0.2+i)*8;

        const fy=
          Y+
          (i?-1:1)*R*0.8+
          Math.cos(t*0.2+i)*8;

        return {
          x:fx+(p.x-fx)*join,
          y:fy+(p.y-fy)*join,
          z:p.z*join,
          s:1+(p.s-1)*join,
          i
        };
      });

      pair.sort(
        (a,b)=>a.z-b.z
      );

      for (const p of pair) {
        const r=R*p.s;

        const color=
          p.i?INDIGO:ICE;

        c.globalCompositeOperation=
          "lighter";

        glow(
          p.x,p.y,r*1.25,
          color,0.25
        );

        glow(
          p.x,p.y,r*0.72,
          color,0.29
        );

        glow(
          p.x,p.y,r*0.2,
          ICE,0.4
        );

        glyph(
          "気",
          p.x,
          p.y+r*0.04,
          r*0.76,
          "#f1f8ff",1,12
        );
      }

      /* Incoming collective participation. */

      if (
        patronElapsed>=0 &&
        !reduced
      ) {
        drawPatrons(
          X,Y,R,patronElapsed
        );
      }

      /* Golden Musubi center. */

      if (nucleus>0.001) {
        c.globalCompositeOperation=
          "lighter";

        glow(
          X,Y,R*0.72,
          GOLD,
          (0.34+growth*0.12)*nucleus
        );

        glow(
          X,Y,R*0.36,
          "255,184,38",
          0.88*nucleus*
          (1-growth*0.5)
        );

        glow(
          X,Y,R*0.19,
          "255,242,170",
          0.95*nucleus*
          (1-growth*0.65)
        );

        if (growth<=0.001) {
          drawGoldenSphere(
            X,Y,R,0,nucleus,t,

            trans
              ? trans.nucleus
              : 1
          );
        }
      }

      /* Spontaneously generated fruit. */

      if (generativity>0.001) {
        drawFruit(
          X,Y,R,growth,
          generativity,t
        );
      }

      /* Initial formation and Ai relay. */

      if (trans) {
        c.globalCompositeOperation=
          "lighter";

        glow(
          X,Y,
          R*1.15,
          GOLD,
          trans.centerPulse*0.45
        );

        glow(
          X,Y,
          R*0.4,
          "255,244,195",
          trans.centerPulse*0.65
        );

        glow(
          X,Y,
          R*0.8,
          GOLD,
          trans.releasePulse*0.3
        );

        drawDescendingAi(
          X,Y,trans
        );
      }

      /* =================================================
         COLLECTIVE MANIFESTATION

         As the sphere encompasses the original
         fields, the entire sacred space gently
         illuminates in synchronization with the
         manifestation of the institutional title.

         No new sphere.
         No interruption of the original Ki.
      ================================================= */

      if (collective) {
        const pulse=
          collective.manifestationPulse;

        if (pulse>0.001) {
          c.globalCompositeOperation=
            "lighter";

          const radius=
            sphereRadius(R,growth);

          glow(
            X,Y,
            radius*1.15,
            GOLD,
            pulse*0.14
          );

          glow(
            X,Y,
            radius*0.72,
            "255,238,170",
            pulse*0.07
          );
        }
      }

      c.globalCompositeOperation=
        "source-over";
    }

    /* =================================================
       MAIN RENDERER
    ================================================= */

    function draw() {
      if (!W || !H) return;

      const state=clock.current;

      const stage=state.stage;
      const elapsed=state.elapsed;
      const t=state.time*STYLE.speed;

      const X=W/2;
      const Y=H*0.48;

      drawBackground(X,Y,t);

      /* STAGE 0 — KI */

      if (stage===0) {
        drawLivingField({
          X,Y,t,
          join:0,
          harmony:0,
          generativity:0,
          axis:0
        });

        return;
      }

      /* STAGE 1 — KI MUSUBI */

      if (stage===1) {
        drawLivingField({
          X,Y,t,

          join:state.reduced
            ? 1
            : smooth(elapsed/2.5),

          harmony:0,
          generativity:0,
          axis:0
        });

        return;
      }

      /* STAGE 2 — AIKI MUSUBI */

      if (stage===2) {
        const trans=transformation(
          state.reduced?14:elapsed
        );

        drawLivingField({
          X,Y,t,

          join:1,

          harmony:
            trans.harmony,

          nucleus:
            trans.nucleus,

          generativity:
            trans.generativity,

          axis:
            trans.axis,

          trans
        });

        return;
      }

      /* STAGE 3 — COLLECTIVE MANIFESTATION */

      if (stage===3) {
        const collective=collectivePhase(
          elapsed,
          state.reduced
        );

        drawLivingField({
          X,Y,t,
          join:1,
          harmony:1,
          generativity:1,
          axis:1,

          growth:
            collective.growth,

          patronElapsed:
            collective.patronElapsed,

          reduced:
            state.reduced,

          collective
        });
      }
    }

    /* RESPONSIVE CANVAS */

    function resize() {
      W=cv.clientWidth;
      H=cv.clientHeight;

      if (!W || !H) return;

      const d=Math.min(
        window.devicePixelRatio||1,
        2
      );

      cv.width=Math.round(W*d);
      cv.height=Math.round(H*d);

      c.setTransform(
        d,0,0,d,0,0
      );

      lastSignature="";
      draw();
    }

    function tick() {
      const s=clock.current;

      const signature=
        `${s.stage}:${s.elapsed}:${s.time}:${s.reduced}`;

      if (signature!==lastSignature) {
        lastSignature=signature;
        draw();
      }

      frame=requestAnimationFrame(tick);
    }

    resize();

    const observer=
      new ResizeObserver(resize);

    observer.observe(cv);

    frame=requestAnimationFrame(tick);

    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
    };

  },[clock]);

  return (
    <canvas
      ref={canvas}
      className="energy-field"
      role="img"
      aria-label={
        "Two Ki fields enter relationship. "+
        "Ai descends from Heaven and forms "+
        "the golden Musubi sphere. "+
        "Ai emerges from the sphere. "+
        "Collective participation expands "+
        "the golden field into a sacred space."
      }
    />
  );
}

/* =====================================================
   SECOND AI

   Emerges from the fully formed golden sphere.

   Travels downward into the Japanese title.
===================================================== */

function AiRelay({clock,sectionRef}) {
  const relayRef=useRef(null);

  useEffect(()=>{
    let frame;

    const relay=relayRef.current;

    if (!relay) return;

    function tick() {
      const s=clock.current;
      const root=sectionRef.current;
      const C=CHOREOGRAPHY;

      if (
        !root ||
        s.stage!==2 ||
        s.reduced ||
        s.elapsed<C.relayBirthStart ||
        s.elapsed>=C.landingEnd
      ) {
        relay.style.opacity="0";

        frame=requestAnimationFrame(tick);
        return;
      }

      const canvas=root.querySelector(
        ".energy-field"
      );

      const destination=root.querySelector(
        ".transforming-ai"
      );

      if (!canvas || !destination) {
        relay.style.opacity="0";

        frame=requestAnimationFrame(tick);
        return;
      }

      const trans=transformation(
        s.elapsed
      );

      const rootRect=
        root.getBoundingClientRect();

      const canvasRect=
        canvas.getBoundingClientRect();

      const targetRect=
        destination.getBoundingClientRect();

      const startX=
        canvasRect.left-rootRect.left+
        canvasRect.width/2;

      const startY=
        canvasRect.top-rootRect.top+
        canvasRect.height*0.48;

      const endX=
        targetRect.left-rootRect.left+
        targetRect.width/2;

      const endY=
        targetRect.top-rootRect.top+
        targetRect.height/2;

      const vertical=trans.relay;

      const lateral=smooth(
        (vertical-0.42)/0.58
      );

      const x=
        lerp(startX,endX,lateral);

      const y=
        lerp(startY,endY,vertical);

      const fullSize=
        Math.min(
          43,
          canvasRect.width*0.12
        );

      const endSize=
        parseFloat(
          getComputedStyle(destination).fontSize
        )||fullSize;

      const birthSize=
        fullSize*(
          0.22+
          0.78*trans.relayBirth
        );

      const size=lerp(
        birthSize,
        endSize,
        vertical
      );

      const glowSize=lerp(
        22,
        12,
        vertical
      );

      relay.style.fontSize=
        `${size}px`;

      relay.style.opacity=
        String(trans.relayOpacity);

      relay.style.transform=
        `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;

      relay.style.textShadow=
        `0 0 ${glowSize}px #ffcf65, `+
        `0 0 ${glowSize*1.8}px #ffb83b`;

      frame=requestAnimationFrame(tick);
    }

    frame=requestAnimationFrame(tick);

    return ()=>
      cancelAnimationFrame(frame);

  },[clock,sectionRef]);

  return (
    <span
      ref={relayRef}
      className="ai-relay"
      aria-hidden="true"
    >
      合
    </span>
  );
}

/* =====================================================
   HORIZONTAL AIKI MUSUBI TRANSFORMATION

   気結び
   合気結び
   合気産び
===================================================== */

function TransformingTitle({elapsed}) {
  const trans=transformation(elapsed);

  const change=
    trans.transmutation;

  const pulse=
    Math.sin(change*Math.PI);

  const muFocus=
    trans.muFocus;

  const finalGold=
    trans.finalGold;

  const finalColor=
    `rgb(${Math.round(lerp(238,255,finalGold))},`+
    `${Math.round(lerp(245,227,finalGold))},`+
    `${Math.round(lerp(255,160,finalGold))})`;

  return (
    <div
      className="transforming-title"
      aria-label={
        change>=0.99
          ? "合気産び"
          : trans.landing>=0.99
            ? "合気結び"
            : "気結び"
      }
    >

      <span
        className="transforming-ai"
        style={{
          width:`${trans.slot}em`,

          opacity:
            trans.landing,

          textShadow:
            `0 0 ${lerp(12,0,finalGold)}px #ffca65`
        }}
      >
        合
      </span>

      <span
        className="transforming-ki"
        style={{
          color:
            trans.kiPulse>0.05
              ? "#fff2c6"
              : finalColor,

          textShadow:
            `0 0 ${trans.kiPulse*24}px #ffcf65`,

          transform:
            `scale(${1+trans.kiPulse*0.06})`
        }}
      >
        気
      </span>

      <span
        className="transforming-mu"
      >

        <span
          className="mu-halo"
          aria-hidden="true"
          style={{
            opacity:
              muFocus*0.85,

            transform:
              `scale(${1+muFocus*0.35})`
          }}
        />

        <span
          className="mu-joining"
          style={{
            opacity:1-change,

            color:
              muFocus>0.05
                ? "#fff3cf"
                : "#eef5ff",

            transform:
              `scale(${1+muFocus*0.09})`,

            textShadow:
              `0 0 ${muFocus*22}px #ffcf65`
          }}
        >
          結
        </span>

        <span
          className="mu-generation"
          style={{
            opacity:change,

            transform:
              `scale(${1+muFocus*0.12+pulse*0.07})`,

            textShadow:
              `0 0 ${muFocus*23}px #ffca65, `+
              `0 0 ${muFocus*40}px #ffad32`
          }}
        >
          産
        </span>

      </span>

      <span
        style={{
          color:finalColor
        }}
      >
        び
      </span>

    </div>
  );
}

/* =====================================================
   COLLECTIVE MANIFESTATION TITLE

   The same golden sphere now encompasses
   the original Ki fields.

   合気産び becomes:

   聖都合気武道会

   The title is generated by the expansion
   of the collective field.

   No arbitrary independent crossfade timer.
===================================================== */

function ManifestationTitle({
  phase,
  manifestation
}) {
  const m=phase.emergence;
  const pulse=phase.manifestationPulse;

  const glyphCount=
    Array.from(manifestation.jp).length;

  return (
    <div
      className="manifestation-title-shell"

      aria-label={
        m>=0.98
          ? manifestation.jp
          : "合気産び"
      }

      style={{
        "--manifestation-length":
          glyphCount
      }}
    >

      {/* Original Aiki Musubi title. */}

      <span
        className="manifestation-title source"
        aria-hidden="true"

        style={{
          opacity:1-m,

          transform:
            `scale(${1+pulse*0.025})`,

          textShadow:
            `0 0 ${pulse*22}px #ffcf65`
        }}
      >
        合気産び
      </span>

      {/* The collective fruit emerges. */}

      <span
        className="manifestation-title result"
        aria-hidden="true"

        style={{
          opacity:m,

          transform:
            `scale(${0.97+0.03*m+pulse*0.025})`,

          textShadow:
            `0 0 ${pulse*26+phase.fulfillment*8}px #ffca65, `+
            `0 0 ${pulse*42}px rgba(255,190,70,.35)`
        }}
      >
        {manifestation.jp}
      </span>

    </div>
  );
}

/* =====================================================
   COLLECTIVE HEADING TRANSFORMATION
===================================================== */

function ManifestationHeading({
  phase,
  manifestation
}) {
  const m=phase.emergence;

  return (
    <div
      className="collective-heading"
      aria-label={
        m>=0.5
          ? manifestation.en+" "+manifestation.sub
          : "Collective Aiki Musubi"
      }
    >

      <div
        className="collective-heading-source"
        aria-hidden="true"
        style={{
          opacity:1-m
        }}
      >
        <h1>
          COLLECTIVE AIKI MUSUBI
        </h1>
      </div>

      <div
        className="collective-heading-result"
        aria-hidden="true"
        style={{
          opacity:m
        }}
      >

        <h1>
          {manifestation.en}
        </h1>

        <div className="stage-subline">
          {manifestation.sub}
        </div>

      </div>

    </div>
  );
}

/* =====================================================
   UNIVERSAL MUSUBI COMPONENT

   One animation engine.
   Multiple institutional manifestations.

   <Musubi manifestation="seito"/>
   <Musubi manifestation="seitoryu"/>
   <Musubi manifestation="budokai"/>
   <Musubi manifestation="suenaka"/>
   <Musubi manifestation="patrons"/>
===================================================== */

function Musubi({
  manifestation=DEFAULT_MANIFESTATION
}) {
  const sectionRef=useRef(null);

  const identity=
    MANIFESTATIONS[manifestation] ||
    MANIFESTATIONS.seito;

  const {
    clock,
    stage,
    elapsed,
    paused,
    reducedMotion,
    selectStage,
    togglePlayback,
    replay
  }=useNarrative();

  const current=STAGES[stage];

  const collective=collectivePhase(
    elapsed,
    reducedMotion
  );

  let heading=current.en;
  let meaning=current.meaning;

  /* STAGE TWO: approved wording. */

  if (stage===2) {
    heading=
      elapsed<CHOREOGRAPHY.landingEnd
        ? "KI MUSUBI"
        : "AIKI MUSUBI";

    if (
      elapsed<CHOREOGRAPHY.transmutationStart
    ) {
      meaning=
        "Ai enters, harmonizing energies.";

    } else if (
      elapsed<CHOREOGRAPHY.settledEnd
    ) {
      meaning=
        "Mundane joining becomes participation in divine creation.";

    } else {
      meaning=
        "Harmonized energies become spontaneously generative.";
    }
  }

  /* STAGE THREE: collective emergence. */

  if (stage===3) {
    if (collective.emergence<0.5) {
      meaning=STAGES[3].meaning;
    } else {
      meaning=identity.meaning;
    }
  }

  const controls=[
    ["気","KI"],
    ["気結び","MUSUBI"],
    ["合気産び","AIKI MUSUBI"],
    [identity.controlJP,identity.controlEN]
  ];

  return (
    <section
      className="musubi"
      ref={sectionRef}
      data-manifestation={manifestation}
    >

      <EnergyField clock={clock}/>

      <div className="identity musubi-identity">

        {/* Japanese title */}

        {stage===2 ? (

          <TransformingTitle
            elapsed={elapsed}
          />

        ) : stage===3 ? (

          <ManifestationTitle
            phase={collective}
            manifestation={identity}
          />

        ) : (

          <div className="jp gold">
            {current.jp}
          </div>

        )}

        {/* Stable heading footprint.

           Prevents the canvas changing height
           when a heading gains a subtitle.
        */}

        <div className="narrative-heading-slot">

          <div
            className="narrative-spacer heading-footprint"
            aria-hidden="true"
          >

            <h1>
              COLLECTIVE AIKI MUSUBI
            </h1>

            <div className="stage-subline">
              {identity.sub || "AIKI MUSUBI"}
            </div>

          </div>

          {stage===3 ? (

            <ManifestationHeading
              phase={collective}
              manifestation={identity}
            />

          ) : (

            <h1>{heading}</h1>

          )}

        </div>

        {/* Stable caption footprint.

           All stages reserve the same space.
        */}

        <div className="narrative-meaning-slot">

          <p
            className="motto narrative-spacer"
            aria-hidden="true"
          >
            {STAGES[3].meaning}
          </p>

          <p
            className="motto narrative-spacer"
            aria-hidden="true"
          >
            {identity.meaning}
          </p>

          {stage===3 ? (

            <>

              <p
                className="motto"
                aria-hidden="true"
                style={{
                  opacity:
                    1-collective.emergence
                }}
              >
                {STAGES[3].meaning}
              </p>

              <p
                className="motto"
                aria-hidden="true"
                style={{
                  opacity:
                    collective.emergence
                }}
              >
                {identity.meaning}
              </p>

              <span className="sr-only">
                {meaning}
              </span>

            </>

          ) : (

            <p className="motto">
              {meaning}
            </p>

          )}

        </div>

      </div>

      {/* Heaven–sphere–title relay. */}

      <AiRelay
        clock={clock}
        sectionRef={sectionRef}
      />

      {/* Stage controls */}

      <div className="stage-grid">

        {controls.map(([jp,en],i)=>(
          <button
            type="button"
            key={i}

            className={
              stage===i?"active":""
            }

            aria-pressed={stage===i}

            onClick={()=>selectStage(i)}
          >
            <strong>{jp}</strong>
            <small>{en}</small>
          </button>
        ))}

      </div>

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
            <span>{paused?"▶":"Ⅱ"}</span>
            <span>{paused?"PLAY":"AUTO"}</span>
          </button>

          <button
            className="playback-button"
            type="button"
            onClick={replay}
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
===================================================== */

function CollectiveField() {
  const {clock}=useNarrative({
    initialStage:3,
    sequence:false
  });

  return (
    <EnergyField clock={clock}/>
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

/* =====================================================
   KI PATRON WORDMARK
===================================================== */

function PatronTitle({society=false}) {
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
        {society?"SOCIETY":"WALLET"}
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

      {OFFERINGS.map(item=>(
        <button
          className="offering-row"
          key={item.id}
          disabled={busy}
          onClick={()=>onEnter(item.id)}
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

      <Musubi
        manifestation={DEFAULT_MANIFESTATION}
      />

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

function Dashboard({account,onEnter}) {
  return (
    <>

      <Musubi
        manifestation={DEFAULT_MANIFESTATION}
      />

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

function AccountRow({jp,en,desc,href}) {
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

function Account({account}) {
  const [copyStatus,setCopyStatus]=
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
   HOLY CITY BUDŌ SOCIETY

   The Budōkai route always uses
   the Budōkai manifestation,
   independently of the homepage setting.
===================================================== */

function Budokai() {
  return (
    <>

      <Musubi manifestation="budokai"/>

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

        <p>Charleston · South Carolina</p>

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

    </>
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
          {STAGES[3].meaning}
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

        <h2>Japanese Martial Traditions</h2>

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
  const sections=[
    {
      jp:"形",
      en:"Kata Folios",
      desc:
        "Illustrated technical studies and instructional materials."
    },
    {
      jp:"合気",
      en:"Aiki Studies",
      desc:
        "The study, cultivation and experimental practice of aiki."
    },
    {
      jp:"縁起",
      en:"Seito-ryū Engi",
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

      {sections.map(item=>(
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

      <Musubi manifestation="seito"/>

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

const VALID_ROUTES=new Set([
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
  const route=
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

function BottomNavigation({route}) {
  const activeRoute=
    ["patrons","library","history"].includes(route)
      ? "account"
      : ["membership","instructors"].includes(route)
        ? "budokai"
        : route;

  const links=[
    ["","Home","聖"],
    ["kimusubi","Musubi","気"],
    ["budokai","Budōkai","武"],
    ["account","Wallet","両"]
  ];

  return (
    <nav
      className="bottom-nav"
      aria-label="Application navigation"
    >
      {links.map(([id,label,jp])=>(
        <a
          href={id?`#${id}`:"#"}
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

      <p>Aiki Musubi no Bu</p>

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
===================================================== */

function App() {
  const account=
    useActiveAccount();

  const activeWallet=
    useActiveWallet();

  const reconnecting=
    useIsAutoConnecting();

  const {
    connect,
    isConnecting
  }=useConnectModal();

  const authenticated=
    Boolean(
      client &&
      account &&
      activeWallet?.id===wallets[0].id
    );

  const [route,setRoute]=
    useState(getRoute);

  const [error,setError]=
    useState("");

  const busy=
    isConnecting||reconnecting;

  const signInPending=
    useRef(false);

  useEffect(()=>{
    document.title=
      "Seito-ryū | Ki Musubi";

    function update() {
      setRoute(getRoute());
    }

    window.addEventListener(
      "hashchange",update
    );

    return ()=>
      window.removeEventListener(
        "hashchange",update
      );

  },[]);

  useEffect(()=>{
    if (authenticated) {
      setError("");
      window.scrollTo(0,0);
    }
  },[authenticated,route]);

  function navigate(destination="") {
    const next=
      VALID_ROUTES.has(destination)
        ? destination
        : "";

    setRoute(next);

    window.location.hash=
      next?`#${next}`:"#";
  }

  async function enter(destination=route) {
    setError("");

    if (authenticated) {
      navigate(destination);
      return;
    }

    if (!client) {
      setError(
        "Sign-in is unavailable. "+
        "Thirdweb configuration is missing."
      );

      return;
    }

    if (
      busy ||
      signInPending.current
    ) return;

    signInPending.current=true;

    navigate(destination);

    try {
      await connect({
        client,
        wallets,
        appMetadata:APP_METADATA,
        showAllWallets:false,
        setActive:true,
        title:"Seito-ryū",
        titleIcon:"/assets/seito-mon.png",
        size:"compact",
        theme:"dark"
      });

    } catch {
      setError(
        "Sign-in was cancelled or could not "+
        "be completed. You may try again."
      );

    } finally {
      signInPending.current=false;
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
            key={route}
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
  line-height: 1.55;
}

small {
  color: var(--muted);
}

/* =====================================================
   MUSUBI NARRATIVE
===================================================== */

.musubi {
  position: relative;
  isolation: isolate;
}

.musubi .identity {
  min-height: 240px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.musubi .identity > .jp {
  font-size: clamp(32px,9vw,48px);
  line-height: 1.4;
}

/* Stable text footprint. */

.narrative-heading-slot,
.narrative-meaning-slot {
  display: grid;
  width: 100%;
  justify-items: center;
  align-items: center;
}

.narrative-heading-slot > *,
.narrative-meaning-slot > * {
  grid-area: 1 / 1;
}

.narrative-spacer {
  visibility: hidden;
  pointer-events: none;
  user-select: none;
}

.heading-footprint {
  width: 100%;
  text-align: center;
}

/* =====================================================
   GOLDEN AI RELAY
===================================================== */

.ai-relay {
  position: absolute;
  top: 0;
  left: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 1em;
  height: 1.4em;

  font-family: Georgia,serif;
  font-weight: 400;
  line-height: 1.4;

  color: var(--gold);

  opacity: 0;
  pointer-events: none;
  user-select: none;

  z-index: 8;

  will-change:
    transform,
    opacity;
}

/* =====================================================
   HORIZONTAL AIKI MUSUBI TITLE
===================================================== */

.transforming-title {
  display: flex;
  align-items: center;
  justify-content: center;

  font-family: Georgia,serif;
  font-size: clamp(32px,9vw,48px);

  line-height: 1.4;
  min-height: 1.4em;

  white-space: nowrap;
  position: relative;
}

.transforming-title > span {
  display: inline-block;
}

.transforming-ai {
  color: var(--gold);
  flex-shrink: 0;

  height: 1.4em;
  line-height: 1.4;

  text-align: center;
}

.transforming-ki {
  position: relative;
  transform-origin: center;
}

.transforming-mu {
  position: relative;
  width: 1em;
  height: 1.4em;
  flex-shrink: 0;
}

.mu-joining,
.mu-generation {
  position: absolute;
  inset: 0;

  text-align: center;
  line-height: 1.4;

  transform-origin: center;
}

.mu-joining {
  color: var(--ink);
}

.mu-generation {
  color: var(--gold);
}

.mu-halo {
  position: absolute;
  inset: -35%;

  pointer-events: none;

  background: radial-gradient(
    ellipse at center,
    rgba(255,236,164,.32) 0%,
    rgba(255,194,65,.16) 35%,
    rgba(255,183,38,0) 72%
  );

  filter: blur(5px);

  transform-origin: center;

  opacity: 0;
}

/* =====================================================
   COLLECTIVE MANIFESTATION

   Responsive Japanese title.

   Long institutional names fit on one line.
===================================================== */

.manifestation-title-shell {
  position: relative;

  display: grid;
  place-items: center;

  width: 100%;
  min-width: 0;

  font-family: Georgia,serif;
  font-size: clamp(32px,9vw,48px);

  line-height: 1.4;
  min-height: 1.4em;
}

.manifestation-title {
  grid-area: 1 / 1;
  white-space: nowrap;
  text-align: center;
  transform-origin: center;
}

.manifestation-title.source {
  color: var(--gold);
}

.manifestation-title.result {
  color: var(--gold);

  font-size: min(
    1em,
    calc(
      (100vw - 48px) /
      var(--manifestation-length)
    )
  );

  letter-spacing: .015em;
}

.collective-heading {
  width: 100%;

  display: grid;
  align-items: center;
  justify-items: center;
}

.collective-heading > div {
  grid-area: 1 / 1;
  width: 100%;
  text-align: center;
}

.collective-heading-result h1 {
  color: var(--ink);
  margin-bottom: 5px;
}

.stage-subline {
  color: var(--gold);

  font-size: 11px;
  letter-spacing: .15em;
  line-height: 1.4;

  margin: 0 0 6px;

  text-align: center;
}

.musubi .motto {
  margin: 14px 0;
  max-width: 560px;
}

/* STAGE CONTROLS */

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

/* LIBRARY */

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

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* MOBILE */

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
    min-height: 255px;
  }

  .musubi h1 {
    font-size: 17px;
    letter-spacing: .14em;
  }

}

/* DESKTOP */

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

/* REDUCED MOTION */

@media (prefers-reduced-motion:reduce) {

  * {
    transition: none !important;
  }

  .ai-relay {
    display: none;
  }

}

/* =====================================================
   COMPACT FULL-SCREEN MOBILE MUSUBI
===================================================== */

@media (max-width:767px) {

  .header {
    min-height: 56px;
    padding: 10px 12px;
  }

  .brand img {
    width: 30px;
    height: 30px;
  }

  .brand-jp {
    font-size: 21px;
  }

  .header-signin {
    padding: 8px 10px;
  }

  main {
    padding: 8px 12px;
  }

  .musubi {
    display: grid;

    grid-template-rows:
      minmax(180px,1fr)
      auto
      auto
      auto;

    height: calc(100vh - 72px);
    height: calc(100svh - 72px);

    gap: 6px;
  }

  .musubi .energy-field {
    width: 100%;
    height: 100%;
    min-height: 0;
    display: block;
  }

  .musubi .identity {
    min-height: 0;
    padding: 4px 4px 8px;
    gap: 5px;
    justify-content: center;
  }

  .musubi .identity > .jp,
  .transforming-title,
  .manifestation-title-shell {
    font-size: clamp(30px,9vw,40px);
    line-height: 1.2;
  }

  .transforming-title,
  .manifestation-title-shell {
    min-height: 1.2em;
  }

  .transforming-ai {
    height: 1.2em;
    line-height: 1.2;
  }

  .ai-relay {
    height: 1.2em;
    line-height: 1.2;
  }

  .transforming-mu {
    height: 1.2em;
  }

  .mu-joining,
  .mu-generation {
    line-height: 1.2;
  }

  .musubi h1 {
    font-size: 15px;
    letter-spacing: .16em;
    line-height: 1.3;
    margin: 4px 0;
  }

  .collective-heading-result h1 {
    font-size: 14px;
    letter-spacing: .12em;
    margin: 4px 0;
  }

  .stage-subline {
    font-size: 9px;
    letter-spacing: .14em;
    line-height: 1.3;
    margin: 2px 0 3px;
  }

  .musubi .motto {
    font-size: 16px;
    line-height: 1.4;
    margin: 4px 0 2px;
    max-width: 340px;
  }

  .stage-grid {
    gap: 5px;
  }

  .stage-grid button {
    padding: 9px 2px;
    min-height: 58px;
  }

  .stage-grid button strong {
    font-size: 18px;
    margin-bottom: 4px;
  }

  .stage-grid button small {
    font-size: 7px;
  }

  .playback-control {
    padding: 0;
    gap: 8px;
  }

  .playback-button {
    min-height: 26px;
    padding: 5px 12px;
    font-size: 9px;
  }

  .authenticated .musubi {
    height: calc(100svh - 210px);
    min-height: 420px;
  }

  .patrons .energy-field {
    height: clamp(280px,90vw,420px);
  }

}

/* Short screens and landscape */

@media (max-width:767px)
and (max-height:500px) {

  .musubi,
  .authenticated .musubi {
    height: auto;
    min-height: 0;
  }

  .musubi .energy-field {
    height: 260px;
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
