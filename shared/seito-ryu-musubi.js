/* =====================================================
   SEITO — SEITO-RYU MUSUBI VISUALIZATION
   Version 1.0

   気 → 気結び → 合気産び → 聖都流

   Independent ryū-specific web component.

   Original radial plasma geometry retained.
   Expanded ceremonial choreography.
   Seven-second completed-stage holds.
   2.5 seconds per deliberate transformation.

   Parchment, ink and vermilion interface.
   Midnight-indigo celestial field.

   Institutional fruits remain a secondary layer.
   No patron accumulation in the core narrative.
   No torii in the ryū-specific visualization.

   Does not modify the shared aiki-musubi component.
   Independent of React, Thirdweb and authentication.
   ===================================================== */

import { MANIFESTATIONS } from "./manifestations.js";

const TAU = Math.PI * 2;

const HOLD = 7;
const MOVEMENT = 2.5;

const KI_START = 0;
const MUSUBI_START = HOLD;
const AIKI_START = MUSUBI_START + MOVEMENT + HOLD;

const AIKI_MOVEMENTS = 11;
const AIKI_DURATION = AIKI_MOVEMENTS * MOVEMENT + HOLD;

const RYU_START = AIKI_START + AIKI_DURATION;
const RYU_DURATION = MOVEMENT * 2 + HOLD;

const CORE_DURATION = RYU_START + RYU_DURATION;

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

const lerp = (a,b,t) =>
  a + (b-a)*t;

const random = i => {
  const n =
    Math.sin(i*127.1+311.7)*43758.5453;
  return n-Math.floor(n);
};

const progress = (elapsed,start,end) =>
  smooth((elapsed-start)/(end-start));

const pulse = (elapsed,start,end) =>
  Math.sin(
    Math.PI*clamp((elapsed-start)/(end-start))
  );

/* =====================================================
   PRINCIPAL NARRATIVE
   ===================================================== */

export const STAGES = Object.freeze([
  {
    jp:"気",
    en:"Ki",
    heading:"Ki — Energy",
    meaning:"Created potential.",
    start:KI_START,
    duration:HOLD
  },
  {
    jp:"気結び",
    en:"Ki musubi",
    heading:"Ki musubi",
    meaning:"Energies enter into relationship.",
    start:MUSUBI_START,
    duration:MOVEMENT+HOLD
  },
  {
    jp:"合気産び",
    en:"Aiki Musubi",
    heading:"Aiki Musubi",
    meaning:"Harmonized energies spontaneously generate.",
    start:AIKI_START,
    duration:AIKI_DURATION
  },
  {
    jp:"聖都流",
    en:"Seito-ryū",
    heading:"Seito-ryū",
    meaning:"One living expression of Aiki Musubi.",
    start:RYU_START,
    duration:RYU_DURATION
  }
]);

/* =====================================================
   SECONDARY FRUITION AND INSTITUTIONS

   These are not additional stages.
   They do not control the metaphysical progression.
   ===================================================== */

const FRUITS = [
  {
    jp:"実結び",
    en:"Mi musubi",
    meaning:"Cultivated fruition"
  },
  {
    jp:"実産び",
    en:"Mi Musubi",
    meaning:"Generative fruition"
  },
  {
    jp:"実り",
    en:"Minori",
    meaning:"The fruits of cultivation"
  }
];

const INSTITUTIONS = [
  {
    key:"budokai",
    label:"Budōkai"
  },
  {
    key:"jikkenjo",
    label:"Jikkenjō"
  },
  {
    key:"kobo",
    label:"Kōbō"
  },
  {
    key:"keikocho",
    label:"Keikochō"
  },
  {
    key:"patrons",
    label:"Ki Kōenkai"
  },
  {
    key:"silverbridge",
    label:"Gin no Hashi"
  }
];

/* =====================================================
   EXPANDED AIKI MUSUBI CHOREOGRAPHY

   All times are relative to AIKI_START.

    0.0– 2.5  Heaven–Earth axis
    2.5– 5.0  Descent of Ai
    5.0– 7.5  Nucleus and absorption
    7.5–10.0  Relay birth
   10.0–12.5  Relay movement
   12.5–15.0  Relay landing
   15.0–17.5  Ki illumination
   17.5–20.0  Vermilion Mu illumination
   20.0–22.5  結 → 産
   22.5–25.0  Return to gold
   25.0–27.5  Generative fruition
   27.5–34.5  Completed manifestation hold
   ===================================================== */

const CHOREOGRAPHY = {
  axisEnd:2.5,
  descentStart:2.5,
  descentEnd:5,
  sphereFormEnd:7.5,
  relayBirthStart:7.5,
  relayStart:10,
  relayEnd:12.5,
  landingEnd:15,
  kiPulseStart:15,
  kiPulseEnd:17.5,
  muFocusStart:17.5,
  transmutationStart:20,
  transmutationEnd:22.5,
  settledEnd:25,
  generativityEnd:27.5
};

function transformation(elapsed){

  const C = CHOREOGRAPHY;

  const descent = progress(
    elapsed,
    C.descentStart,
    C.descentEnd
  );

  const nucleus = progress(
    elapsed,
    C.descentEnd,
    C.sphereFormEnd
  );

  const absorption = nucleus;

  const relayBirth = progress(
    elapsed,
    C.relayBirthStart,
    C.relayStart
  );

  const relay = progress(
    elapsed,
    C.relayStart,
    C.relayEnd
  );

  const landing = progress(
    elapsed,
    C.relayEnd,
    C.landingEnd
  );

  const muFocus =
    progress(
      elapsed,
      C.muFocusStart,
      C.transmutationStart
    )*
    (
      1-progress(
        elapsed,
        C.transmutationEnd,
        C.settledEnd
      )
    );

  return {
    descent,
    nucleus,
    absorption,
    relayBirth,
    relay,
    landing,

    slot:progress(
      elapsed,
      C.relayStart,
      C.relayEnd
    ),

    kiPulse:pulse(
      elapsed,
      C.kiPulseStart,
      C.kiPulseEnd
    ),

    muFocus,

    transmutation:progress(
      elapsed,
      C.transmutationStart,
      C.transmutationEnd
    ),

    finalGold:progress(
      elapsed,
      C.transmutationEnd,
      C.settledEnd
    ),

    generativity:progress(
      elapsed,
      C.settledEnd,
      C.generativityEnd
    ),

    centerPulse:pulse(
      elapsed,
      C.descentEnd,
      C.sphereFormEnd
    ),

    releasePulse:pulse(
      elapsed,
      C.relayBirthStart,
      C.relayStart
    ),

    harmony:progress(
      elapsed,
      C.relayBirthStart,
      C.landingEnd
    ),

    third:progress(
      elapsed,
      C.relayBirthStart,
      C.landingEnd
    ),

    axis:progress(
      elapsed,
      0,
      C.axisEnd
    ),

    descendingOpacity:
      progress(elapsed,0,C.axisEnd)*
      (1-absorption),

    relayOpacity:
      relayBirth*(1-landing)
  };
}

/* =====================================================
   RYU-SPECIFIC PRESENTATION

   Matches the root institutional stylesheet.
   All CSS is isolated within the shadow root.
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

.am-stages {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));

  gap:5px;
  padding:8px 8px 12px;
}

button {
  font:inherit;
  cursor:pointer;

  border:1px solid var(--am-line);
  border-radius:2px;

  background:transparent;
  color:var(--am-ink);
}

.am-stages button {
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:space-between;

  min-width:0;
  min-height:126px;

  padding:12px 3px 8px;
  gap:7px;

  transition:
    background .6s ease,
    color .6s ease,
    border-color .6s ease;
}

.am-stages button b {
  display:flex;
  align-items:center;
  justify-content:center;

  min-height:88px;

  writing-mode:vertical-rl;
  text-orientation:upright;

  white-space:nowrap;

  font-family:var(--am-brush);
  font-size:clamp(19px,5vw,28px);
  font-weight:400;

  line-height:1.15;
  letter-spacing:.05em;

  color:var(--am-ink);
}

.am-stages button small {
  display:block;
  min-height:24px;

  align-content:center;

  font-family:var(--am-serif);
  font-size:clamp(10px,2.7vw,14px);

  line-height:1.15;
}

.am-stages button.active {
  background:var(--am-folio);

  border-color:var(--am-shu);

  box-shadow:
    inset 0 -2px 0 var(--am-shu);
}

.am-stages button.active b,
.am-stages button.active small {
  color:var(--am-shu);
}

#scene {
  position:relative;

  width:100%;
}

#field {
  display:block;

  width:100%;
  height:clamp(280px,90vw,470px);

  background:#02040e;
}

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

/* Secondary fruition */

.am-fruits {
  border-top:1px solid var(--am-line);

  margin:0 14px;
  padding:18px 0 12px;
}

.am-fruit-grid {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));

  gap:8px;
}

.am-fruit {
  min-width:0;
}

.am-fruit b {
  display:block;

  color:var(--am-shu);

  font-family:var(--am-brush);
  font-size:clamp(19px,5vw,26px);
  font-weight:400;
}

.am-fruit small {
  display:block;

  color:var(--am-ink);

  font-family:var(--am-serif);
  font-size:14px;

  margin-top:4px;
}

.am-fruit-caption {
  display:block;

  margin-top:3px;

  color:var(--am-muted);

  font-family:var(--am-serif);
  font-size:11px;
  line-height:1.25;
}

/* Institutional manifestations */

.am-institutions {
  display:flex;
  align-items:center;
  justify-content:center;
  flex-wrap:wrap;

  column-gap:12px;
  row-gap:8px;

  margin:16px auto 4px;
  padding:12px 4px 2px;

  border-top:1px solid var(--am-line);
}

.am-institution {
  display:inline-flex;

  flex-direction:column;
  align-items:center;

  gap:2px;
}

.am-institution b {
  color:var(--am-shu);

  font-family:var(--am-brush);
  font-weight:400;
  font-size:14px;
}

.am-institution small {
  color:var(--am-ink);

  font-family:var(--am-serif);
  font-size:12px;
}

/* Playback controls */

.am-controls {
  max-width:640px;
  margin:0 auto;
  padding:8px 14px 10px;
}

.am-play {
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:center;

  gap:8px;

  margin:8px 0;
}

.am-play button {
  padding:7px 15px;

  min-height:36px;

  font-size:13px;
}

.am-play button:hover {
  border-color:var(--am-shu);
  color:var(--am-shu);
}

input[type=range] {
  display:block;

  width:100%;

  margin:10px 0;

  accent-color:var(--am-shu);
}

.am-time,
.am-foot {
  color:var(--am-muted);

  font-family:var(--am-serif);
  font-size:11px;
  letter-spacing:.035em;

  line-height:1.5;
}

.am-foot {
  margin:4px 14px 16px;
}

button:focus-visible,
input:focus-visible {
  outline:2px solid var(--am-shu);
  outline-offset:3px;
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

  .am-stages button {
    min-height:118px;
  }

  .am-stages button b {
    font-size:20px;
    min-height:84px;
  }

  .am-stages button small {
    font-size:10px;
  }

  #heading {
    font-size:19px;
  }

  #meaning {
    font-size:16px;
  }

  .am-fruit small {
    font-size:12px;
  }

  .am-fruit-caption {
    font-size:10px;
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

function mountVisualization(host){

  const root=
    host.shadowRoot||
    host.attachShadow({mode:"open"});

  const fieldOnly=
    host.getAttribute("mode")==="field";

  const controls=
    host.getAttribute("controls")!=="false"&&
    !fieldOnly;

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const initial=host.hasAttribute("start")
    ?Number(host.getAttribute("start"))
    :(fieldOnly?RYU_START+5:0);

  const end=CORE_DURATION;

  const start=Number.isFinite(initial)
    ?Math.max(0,Math.min(end,initial))
    :0;

  root.innerHTML=`

    <style>${CSS}</style>

    <section class="am-shell${fieldOnly?" am-field-only":""}">

      <nav
        class="am-stages"
        aria-label="Seito-ryū Musubi narrative"
        ${controls?"":"hidden"}
      >

        ${STAGES.map(stage=>`

          <button
            type="button"
            data-t="${stage.start}"
            aria-pressed="false"
          >
            <b lang="ja">${stage.jp}</b>
            <small>${stage.en}</small>
          </button>

        `).join("")}

      </nav>

      <div id="scene">

        <canvas
          id="field"
          role="img"
          aria-label="White and indigo Ki enter relationship. Golden Ai descends from Heaven and joins the threefold generative field."
        ></canvas>

        <div id="identity" ${fieldOnly?"hidden":""}>

          <div id="jp" lang="ja">気</div>

          <div id="heading">
            Ki — Energy
          </div>

          <p id="meaning">
            Created potential.
          </p>

        </div>

        <span id="relay" aria-hidden="true">合</span>

      </div>

      <section
        class="am-fruits"
        aria-label="The fruits of Aiki Musubi"
        ${fieldOnly?"hidden":""}
      >

        <div class="am-fruit-grid">

          ${FRUITS.map(f=>`

            <div class="am-fruit">

              <b lang="ja">${f.jp}</b>

              <small>${f.en}</small>

              <span class="am-fruit-caption">
                ${f.meaning}
              </span>

            </div>

          `).join("")}

        </div>

        <div
          class="am-institutions"
          aria-label="Institutional manifestations"
        >

          ${INSTITUTIONS
            .filter(item=>MANIFESTATIONS[item.key])
            .map(item=>`

              <span class="am-institution">

                <b lang="ja">
                  ${MANIFESTATIONS[item.key].jp}
                </b>

                <small>${item.label}</small>

              </span>

            `).join("")}

        </div>

      </section>

      <div class="am-controls" ${controls?"":"hidden"}>

        <div class="am-play">

          <button type="button" id="pause">
            Ⅱ Pause
          </button>

          <button type="button" id="replay">
            ↻ Replay
          </button>

        </div>

        <input
          id="scrub"
          type="range"
          min="0"
          max="${end}"
          step="0.01"
          value="0"
          aria-label="Animation timeline"
        >

        <div id="time" class="am-time"></div>

      </div>

      <p class="am-foot" ${controls?"":"hidden"}>
        Illustrative visualization of Aiki Musubi.
      </p>

    </section>
  `;

  const $=id=>root.getElementById(id);

  const cv=$("field");
  const c=cv.getContext("2d");

  if(!c){
    $("meaning").textContent=
      "Canvas is unavailable in this browser.";
    return ()=>root.replaceChildren();
  }

  let W=340;
  let H=440;

  /* CELESTIAL BACKGROUND AND GOLDEN FRUIT */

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

  /* =====================================================
     ORIGINAL DRAWING PRIMITIVES
     ===================================================== */

  function glow(x,y,r,color,opacity){

    if(r<0.1||opacity<=0.001)return;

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
    c.fillRect(x-r,y-r,r*2,r*2);
  }

  function dot(x,y,r,color,opacity){

    if(opacity<=0.001)return;

    c.beginPath();
    c.arc(x,y,Math.max(0.1,r),0,TAU);

    c.fillStyle=
      `rgba(${color},${clamp(opacity)})`;

    c.fill();
  }

  function line(x1,y1,x2,y2,color,width){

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
  ){

    if(opacity<=0.001)return;

    c.save();

    c.globalCompositeOperation="source-over";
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

  /* DEEP INDIGO COSMIC FIELD */

  function drawBackground(X,Y,t){

    c.globalCompositeOperation="source-over";

    const bg=c.createRadialGradient(
      X,Y,0,
      X,Y,Math.max(W,H)*0.72
    );

    bg.addColorStop(0,"#0e1b46");
    bg.addColorStop(0.56,"#050b21");
    bg.addColorStop(1,"#02040e");

    c.fillStyle=bg;
    c.fillRect(0,0,W,H);

    c.globalCompositeOperation="lighter";

    for(const s of stars){

      const u=((s.u-t*s.v)%1+1)%1;

      const r=
        Math.hypot(W,H)*0.67*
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

  /* HEAVEN–EARTH AXIS */

  function drawAxis(X,entrance){

    if(entrance<=0.001)return;

    const top=44;
    const bottom=H-44;

    const length=
      Math.max(0,bottom-top)*entrance;

    const g=c.createLinearGradient(
      X,top,X,bottom
    );

    g.addColorStop(
      0,
      "rgba(255,205,80,0)"
    );

    g.addColorStop(0.08,"#ffd568");
    g.addColorStop(0.5,"#ffe7a6");
    g.addColorStop(0.92,"#ffd568");

    g.addColorStop(
      1,
      "rgba(255,205,80,0)"
    );

    c.save();

    c.globalCompositeOperation="lighter";

    c.fillStyle=g;
    c.shadowColor="#ffc84d";
    c.shadowBlur=17;

    c.globalAlpha=0.24;
    c.fillRect(X-3,top,6,length);

    c.globalAlpha=1;
    c.fillRect(X-0.85,top,1.7,length);

    c.restore();

    glow(X,58,18,GOLD,0.55*entrance);
    dot(X,58,2.8,GOLD,entrance);

    const earth=
      smooth((entrance-0.8)/0.2);

    glow(X,H-58,18,GOLD,0.55*earth);
    dot(X,H-58,2.8,GOLD,earth);

    glyph(
      "天",X,23,23,
      "#ffe9ac",entrance,4
    );

    glyph(
      "HEAVEN",X,39,9,
      "#ffe9ac",entrance,0,
      "Georgia, serif"
    );

    glyph(
      "地",X,H-20,23,
      "#ffe9ac",earth,4
    );

    glyph(
      "EARTH",X,H-37,9,
      "#ffe9ac",earth,0,
      "Georgia, serif"
    );
  }

  /* DESCENDING AI — 合 */

  function drawDescendingAi(X,Y,trans){

    const opacity=trans.descendingOpacity;

    if(opacity<=0.001)return;

    const y=
      48+(Y-48)*trans.descent;

    const size=
      Math.min(43,W*0.12)*
      (1-0.65*trans.absorption);

    c.globalCompositeOperation="lighter";

    glow(
      X,y,
      52*(1-0.35*trans.absorption),
      GOLD,
      0.65*opacity
    );

    glyph(
      "合",X,y,size,
      "#ffe3a0",opacity,22
    );
  }

  /* PEARLESCENT RADIATION */

  function pearlRing(X,Y,R,u,k,opacity,t){

    const radius=R*(1.95+u*1.16);

    const fade=
      Math.sin(Math.PI*u)*
      STYLE.radiation*opacity;

    if(fade<=0.001)return;

    for(let j=0;j<96;j++){

      const a=j/96*TAU;
      const b=(j+1)/96*TAU;

      const hue=
        (j/96*360+t*6+k*65)%360;

      c.beginPath();
      c.arc(X,Y,radius,a,b+0.009);

      c.strokeStyle=
        `hsla(${hue},90%,92%,${fade*0.8})`;

      c.lineWidth=1.3;
      c.stroke();
    }
  }

  /* GENERATIVE GOLDEN NUCLEUS */

  function sphereRadius(R,growth){

    return R*(
      0.15+
      (STYLE.sphereFinalRadius-0.15)*growth
    );
  }

  function drawGoldenSphere(
    X,Y,R,growth,opacity,t,
    formation=1
  ){

    if(opacity<=0.001||formation<=0.001)return;

    const pulse=
      0.99+0.01*Math.sin(t*0.7);

    const radius=
      sphereRadius(R,growth)*
      pulse*formation;

    const transparency=
      1-0.88*smooth(growth*2);

    c.globalCompositeOperation="lighter";

    glow(
      X,Y,radius*1.28,GOLD,
      (0.22+growth*0.14)*opacity
    );

    const sphere=c.createRadialGradient(
      X-radius*0.23,
      Y-radius*0.28,
      0,X,Y,radius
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

  /* GOLDEN FRUIT */

  function drawFruit(X,Y,R,growth,opacity,t){

    if(opacity<=0.001)return;

    c.globalCompositeOperation="lighter";

    for(let i=0;i<seeds.length;i++){

      const p=seeds[i];

      const extra=i<46
        ?1
        :smooth(
          growth*2-
          (i-46)/(seeds.length-46)
        );

      const u=(t*p.v+p.p)%1;

      const a=
        p.a+u*0.65+t*0.02;

      const r=
        R*(0.13+u*(2.4+growth*0.65));

      const x=X+r*Math.cos(a);

      const y=
        Y+r*Math.sin(a)*
        (0.88+p.depth*0.12);

      const f=
        Math.pow(Math.sin(u*Math.PI),0.8)*
        opacity*extra;

      glow(
        x,y,
        4+p.size*2,
        GOLD,
        f*0.25
      );

      dot(
        x,y,
        p.size*(0.7+u*0.5),
        GOLD,f
      );
    }
  }

  /* =====================================================
     THE LIVING THREEFOLD FIELD

     Original plasma geometry, rotational relationships,
     projection, coloration and trails preserved.

     The ryū manifestation arises without a separate
     patron-accumulation stage.
     ===================================================== */

  function drawLivingField({
    X,Y,t,
    join=1,
    harmony=1,
    generativity=1,
    nucleus=generativity,
    axis=1,
    growth=0,
    trans=null,
    third=0
  }){

    const R=Math.min(
      W*0.165,
      H*0.145
    );

    const angle=t*0.58;

    const tilt=
      1.13+0.08*Math.sin(t*0.05);

    const orbit=
      R*(1.6-0.6*harmony);

    function project(a,r=orbit){

      const z=
        r*Math.sin(a)*Math.cos(tilt);

      const s=520/(520-z);

      return {
        x:X+r*Math.cos(a)*s,
        y:Y+r*Math.sin(a)*Math.sin(tilt)*s,
        z,s
      };
    }

    c.globalCompositeOperation="lighter";

    if(growth>0.001){

      drawGoldenSphere(
        X,Y,R,growth,nucleus,t
      );
    }

    if(harmony>0.001){

      for(let k=0;k<3;k++){

        pearlRing(
          X,Y,
          R*(1+growth*0.14),
          (t*0.045+k/3)%1,
          k,harmony,t
        );
      }
    }

    drawAxis(X,axis);

    c.globalCompositeOperation="lighter";

    /* THREEFOLD GEOMETRY */

    const phases=[
      Math.PI/6*third,
      Math.PI-Math.PI/6*third,
      Math.PI*1.5
    ];

    const colors=[
      ICE,INDIGO,GOLD
    ];

    /* OUTER CIRCUMFERENCE TRAILS */

    for(let i=0;i<3;i++){

      const strength=i===2?third:1;

      if(strength<=0.001)continue;

      const color=colors[i];

      const radius=
        i===2?orbit*third:orbit;

      for(let j=76;j>=1;j--){

        const u=j/76;

        const rr=
          radius+
          R*0.91*
          Math.sin(u*Math.PI/2)*
          (i===2?third:1);

        const p=project(
          angle+phases[i]-
          u*Math.PI*
          (1-third/3)*
          STYLE.trails,
          rr
        );

        const size=R*(
          0.035+
          0.67*Math.pow(1-u,1.15)
        );

        const f=
          Math.pow(1-u,0.65)*
          STYLE.trails*join*strength;

        glow(
          p.x,p.y,size*1.3,
          color,f*0.09
        );

        if(j%2===0){

          glow(
            p.x,p.y,size*0.65,
            i===2?GOLD:ICE,
            f*0.028
          );
        }

        if(i!==2&&generativity>0){

          glow(
            p.x,p.y,size*0.85,
            GOLD,
            f*generativity*0.026
          );
        }
      }
    }

    /* LUMINOUS KI AND AI CENTERS */

    const pair=[0,1,2]

      .filter(i=>i!==2||third>0.001)

      .map(i=>{

        const p=project(
          angle+phases[i],
          i===2?orbit*third:orbit
        );

        if(i===2){

          return {
            ...p,
            i,
            strength:third
          };
        }

        const fx=
          X+(i?1:-1)*R*1.2+
          Math.sin(t*0.2+i)*8;

        const fy=
          Y+(i?-1:1)*R*0.8+
          Math.cos(t*0.2+i)*8;

        return {
          x:fx+(p.x-fx)*join,
          y:fy+(p.y-fy)*join,
          z:p.z*join,
          s:1+(p.s-1)*join,
          i,
          strength:1
        };
      });

    pair.sort(
      (a,b)=>a.z-b.z
    );

    for(const p of pair){

      const r=R*p.s;
      const color=colors[p.i];
      const f=p.strength;

      c.globalCompositeOperation="lighter";

      glow(
        p.x,p.y,r*1.25,
        color,0.25*f
      );

      glow(
        p.x,p.y,r*0.72,
        color,0.29*f
      );

      glow(
        p.x,p.y,r*0.2,
        p.i===2?GOLD:ICE,
        0.4*f
      );

      if(p.i!==2){

        glow(
          p.x,p.y,r*1.05,
          GOLD,
          generativity*0.15
        );
      }

      glyph(
        p.i===2?"合":"気",
        p.x,
        p.y+r*0.04,
        r*0.76,
        p.i===2?"#ffe3a0":"#f1f8ff",
        f,12
      );
    }

    /* GOLDEN GENERATIVE CENTER */

    if(nucleus>0.001){

      c.globalCompositeOperation="lighter";

      glow(
        X,Y,R*0.72,GOLD,
        (0.34+growth*0.12)*nucleus
      );

      glow(
        X,Y,R*2.15,GOLD,
        generativity*0.095*
        (0.96+0.04*Math.sin(t*0.23))
      );

      glow(
        X,Y,R*0.36,
        "255,184,38",
        0.88*nucleus*(1-growth*0.5)
      );

      glow(
        X,Y,R*0.19,
        "255,242,170",
        0.95*nucleus*(1-growth*0.65)
      );

      if(growth<=0.001){

        drawGoldenSphere(
          X,Y,R,0,nucleus,t,
          trans?trans.nucleus:1
        );
      }
    }

    /* FRUITION */

    if(generativity>0.001){

      drawFruit(
        X,Y,R,
        growth,
        generativity,
        t
      );
    }

    /* TRANSFORMATION PULSES */

    if(trans){

      c.globalCompositeOperation="lighter";

      glow(
        X,Y,R*1.15,GOLD,
        trans.centerPulse*0.45
      );

      glow(
        X,Y,R*0.4,
        "255,244,195",
        trans.centerPulse*0.65
      );

      glow(
        X,Y,R*0.8,GOLD,
        trans.releasePulse*0.3
      );

      drawDescendingAi(
        X,Y,trans
      );
    }

    c.globalCompositeOperation="source-over";
  }

  /* =====================================================
     NARRATIVE CONTROLLER
     ===================================================== */

  const jp=$("jp");
  const heading=$("heading");
  const meaning=$("meaning");
  const relay=$("relay");
  const scene=$("scene");
  const scrub=$("scrub");
  const pause=$("pause");

  const buttons=[
    ...root.querySelectorAll("[data-t]")
  ];

  let clock=reduced.matches
    ?end
    :start;

  let renderTime=clock;
  let previous=0;
  let frame=0;
  let lastDraw=0;

  let paused=
    reduced.matches||
    host.getAttribute("autoplay")==="false";

  let visible=true;
  let disposed=false;

  /* RESPONSIVE JAPANESE TITLES */

  function fitTitle(text){

    jp.style.fontSize=`${Math.min(
      46,
      Math.max(19,W*0.12),
      Math.max(
        19,
        (W-12)/
        Math.max(1,Array.from(text).length)
      )
    )}px`;
  }

  /* =====================================================
     DELIBERATE TEXTUAL TRANSITIONS

     Expanded from 720 milliseconds to 2.5 seconds.
     ===================================================== */

  const titleAnimations=new Map();

  let captionReady=false;

  function cancelTitleReveal(element){

    titleAnimations.get(element)?.cancel();
    titleAnimations.delete(element);
  }

  function revealText(element){

    cancelTitleReveal(element);

    if(
      !captionReady||
      fieldOnly||
      reduced.matches||
      !element.animate
    )return;

    const animation=element.animate([

      {
        opacity:0.18,
        transform:"translateY(4px)",
        textShadow:"none",
        offset:0
      },

      {
        opacity:0.18,
        transform:"translateY(4px)",
        textShadow:"none",
        offset:0.16
      },

      {
        opacity:1,
        transform:"translateY(0)",
        textShadow:"0 0 12px rgba(176,42,32,.22)",
        offset:0.65
      },

      {
        opacity:1,
        transform:"translateY(0)",
        textShadow:"none",
        offset:1
      }

    ],{
      duration:MOVEMENT*1000,
      easing:"ease-in-out",
      fill:"none"
    });

    titleAnimations.set(
      element,
      animation
    );

    animation.onfinish=()=>{

      if(
        titleAnimations.get(element)===animation
      ){

        titleAnimations.delete(element);
      }
    };

    if(paused){
      animation.finish();
    }
  }

  function setCaption(element,value){

    if(element.textContent===value)return;

    element.textContent=value;

    revealText(element);
  }

  function title(j,e,m){

    if(jp.dataset.key!==j){

      jp.textContent=j;
      jp.dataset.key=j;

      revealText(jp);
    }

    fitTitle(j);

    setCaption(heading,e);
    setCaption(meaning,m);
  }

  /* =====================================================
     TITLE TRANSFORMATION

     気結び → 合気結び → 合気産び

     Retains the descending Ai, the second Ai relay,
     Ki illumination and vermilion Mu transmutation.
     ===================================================== */

  function transformTitle(trans,e){

    if(jp.dataset.key!=="transform"){

      cancelTitleReveal(jp);

      jp.innerHTML=
        '<span id="ai">合</span>'+
        '<span id="ki">気</span>'+
        '<span id="mu">'+
          '<span id="old">結</span>'+
          '<span id="new">産</span>'+
        '</span>'+
        '<span>び</span>';

      jp.dataset.key="transform";
    }

    fitTitle("合気産び");

    const ai=$("ai");

    ai.style.width=
      trans.slot+"em";

    ai.style.opacity=
      trans.landing;

    $("old").style.opacity=
      1-trans.transmutation;

    $("new").style.opacity=
      trans.transmutation;

    $("ki").style.textShadow=
      `0 0 ${trans.kiPulse*24}px #ffcf65`;

    /* VERMILION TRANSMUTATION */

    const mu=$("mu");

    const accent=trans.muFocus;

    const red=Math.round(
      lerp(255,255,accent)
    );

    const green=Math.round(
      lerp(227,82,accent)
    );

    const blue=Math.round(
      lerp(160,57,accent)
    );

    const transmuted=
      trans.transmutation>0.001||
      accent>0.001;

    mu.style.color=
      transmuted
        ?`rgb(${red},${green},${blue})`
        :"var(--am-shu)";

    mu.style.textShadow=accent>0.001
      ?`
        0 0 ${12*accent}px rgba(255,82,57,${accent}),
        0 0 ${30*accent}px rgba(185,56,45,${accent*0.8})
      `
      :trans.finalGold>0.001
        ?"0 0 5px rgba(255,207,101,.45)"
        :"none";

    mu.style.transform=reduced.matches
      ?"none"
      :`scale(${1+0.18*accent})`;

    /* DELIBERATE SUB-STAGE CAPTIONS */

    const C=CHOREOGRAPHY;

    const h=e<C.sphereFormEnd
      ?"Ki musubi"
      :e<C.transmutationStart
        ?"Ai joins the action"
        :"Aiki Musubi";

    let m;

    if(e<C.axisEnd){

      m="Heaven and Earth establish the axis.";

    }else if(e<C.descentEnd){

      m="Ai descends from Heaven.";

    }else if(e<C.sphereFormEnd){

      m="Ai enters the center.";

    }else if(e<C.kiPulseStart){

      m="Harmony arises through participation.";

    }else if(e<C.muFocusStart){

      m="Ki is illuminated through relationship.";

    }else if(e<C.transmutationStart){

      m="Musubi becomes generative.";

    }else if(e<C.generativityEnd){

      m="Through their union, the whole field becomes generative.";

    }else{

      m="Harmonized energies spontaneously generate.";
    }

    setCaption(heading,h);
    setCaption(meaning,m);

    /* SECOND AI RELAY INTO THE HORIZONTAL TITLE */

    if(
      trans.relayOpacity>0.001&&
      !fieldOnly
    ){

      const a=ai.getBoundingClientRect();

      const s=scene.getBoundingClientRect();

      const x=lerp(
        W/2,
        a.left-s.left+a.width/2,
        smooth((trans.relay-0.42)/0.58)
      );

      const y=lerp(
        H*0.48,
        a.top-s.top+a.height/2,
        trans.relay
      );

      relay.style.fontSize=lerp(
        Math.min(43,W*0.12),
        parseFloat(
          getComputedStyle(ai).fontSize
        ),
        trans.relay
      )+"px";

      relay.style.opacity=
        trans.relayOpacity;

      relay.style.transform=
        `translate(${x}px,${y}px) translate(-50%,-50%)`;
    }
  }

  /* =====================================================
     MAIN RENDER FUNCTION
     ===================================================== */

  function draw(){

    if(disposed)return;

    const t=renderTime*STYLE.speed;

    const X=W/2;
    const Y=H*0.48;

    const s=clock;

    drawBackground(X,Y,t);

    relay.style.opacity=0;

    let active=0;

    /* 01 — 気 */

    if(s<MUSUBI_START){

      drawLivingField({
        X,Y,t,
        join:0,
        harmony:0,
        generativity:0,
        axis:0
      });

      title(
        STAGES[0].jp,
        STAGES[0].heading,
        STAGES[0].meaning
      );
    }

    /* 02 — 気結び */

    else if(s<AIKI_START){

      active=1;

      const elapsed=
        s-MUSUBI_START;

      drawLivingField({
        X,Y,t,
        join:progress(
          elapsed,
          0,
          MOVEMENT
        ),
        harmony:0,
        generativity:0,
        axis:0
      });

      title(
        STAGES[1].jp,
        STAGES[1].heading,
        STAGES[1].meaning
      );
    }

    /* 03 — 合気産び */

    else if(s<RYU_START){

      active=2;

      const elapsed=
        s-AIKI_START;

      const trans=
        transformation(elapsed);

      drawLivingField({
        X,Y,t,
        join:1,
        harmony:trans.harmony,
        nucleus:trans.nucleus,
        generativity:trans.generativity,
        axis:trans.axis,
        third:trans.third,
        trans
      });

      transformTitle(
        trans,
        elapsed
      );
    }

    /* 04 — 聖都流

       First movement:
       Golden generative sphere expands.

       Second movement:
       Seito-ryū is revealed.

       Final seven seconds:
       Completed manifestation remains visible.
       ================================================= */

    else{

      active=3;

      const elapsed=
        s-RYU_START;

      const growth=progress(
        elapsed,
        0,
        MOVEMENT
      );

      drawLivingField({
        X,Y,t,
        join:1,
        harmony:1,
        generativity:1,
        nucleus:1,
        axis:1,
        third:1,
        growth
      });

      if(elapsed<MOVEMENT){

        title(
          STAGES[2].jp,
          STAGES[2].heading,
          STAGES[2].meaning
        );

      }else{

        title(
          STAGES[3].jp,
          STAGES[3].heading,
          STAGES[3].meaning
        );
      }
    }

    /* UPDATE PRINCIPAL STAGE NAVIGATION */

    buttons.forEach((b,i)=>{

      b.classList.toggle(
        "active",
        i===active
      );

      b.setAttribute(
        "aria-pressed",
        String(i===active)
      );
    });

    scrub.value=s;

    $("time").textContent=
      s.toFixed(1)+
      " / "+
      end.toFixed(1)+
      " s · "+
      STAGES[active].en;

    pause.textContent=
      paused?"▶ Play":"Ⅱ Pause";

    captionReady=true;
  }

  /* =====================================================
     RESPONSIVE CANVAS
     ===================================================== */

  function resize(){

    if(disposed)return;

    W=cv.clientWidth||
      host.clientWidth||340;

    H=cv.clientHeight||350;

    const d=Math.min(
      window.devicePixelRatio||1,
      2
    );

    cv.width=Math.round(W*d);
    cv.height=Math.round(H*d);

    c.setTransform(
      d,0,0,d,0,0
    );

    draw();
  }

  /* =====================================================
     PLAYBACK
     ===================================================== */

  function seek(v){

    clock=Math.max(
      0,
      Math.min(end,v)
    );

    renderTime=clock;

    draw();
  }

  function tick(now){

    if(disposed)return;

    const dt=previous
      ?Math.min(
        0.05,
        (now-previous)/1000
      )
      :0;

    previous=now;

    if(!paused&&visible){

      clock+=dt;
      renderTime+=dt;

      if(clock>=end){

        clock=end;

        if(!fieldOnly){

          paused=true;

          draw();

        }
      }

      if(now-lastDraw>=30){

        draw();

        lastDraw=now;
      }
    }

    frame=requestAnimationFrame(tick);
  }

  /* =====================================================
     INTERACTIVE CONTROLS
     ===================================================== */

  buttons.forEach(b=>{

    b.onclick=()=>{

      seek(+b.dataset.t);
    };
  });

  pause.onclick=()=>{

    if(paused&&clock>=end){

      paused=false;
      seek(0);

    }else{

      paused=!paused;

      for(const animation of titleAnimations.values()){

        if(paused){

          animation.pause();

        }else{

          animation.play();
        }
      }

      draw();
    }
  };

  $("replay").onclick=()=>{

    paused=reduced.matches;

    seek(0);
  };

  scrub.oninput=()=>{

    paused=true;

    seek(+scrub.value);
  };

  /* =====================================================
     ACCESSIBILITY AND RESOURCE MANAGEMENT
     ===================================================== */

  const onMotion=()=>{

    if(reduced.matches){

      paused=true;

      for(const element of titleAnimations.keys()){

        cancelTitleReveal(element);
      }

      draw();
    }
  };

  reduced.addEventListener?.(
    "change",
    onMotion
  );

  const observer=
    typeof ResizeObserver!=="undefined"
      ?new ResizeObserver(resize)
      :null;

  observer?.observe(cv);

  const intersection=
    typeof IntersectionObserver!=="undefined"

      ?new IntersectionObserver(entries=>{

        visible=
          entries[0]?.isIntersecting??true;

      })

      :null;

  intersection?.observe(host);

  window.addEventListener(
    "resize",
    resize
  );

  resize();

  frame=requestAnimationFrame(tick);

  return ()=>{

    disposed=true;

    for(const element of titleAnimations.keys()){

      cancelTitleReveal(element);
    }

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
   REGISTER INDEPENDENT SEITO-RYU WEB COMPONENT
   ===================================================== */

export class SeitoRyuMusubiElement extends HTMLElement {

  static observedAttributes=[
    "mode",
    "start",
    "controls",
    "autoplay"
  ];

  connectedCallback(){

    if(!this.cleanup){

      this.cleanup=
        mountVisualization(this);
    }
  }

  disconnectedCallback(){

    this.cleanup?.();

    this.cleanup=null;
  }

  attributeChangedCallback(
    name,
    oldValue,
    newValue
  ){

    if(
      oldValue!==newValue&&
      this.isConnected&&
      this.cleanup
    ){

      this.cleanup();

      this.cleanup=
        mountVisualization(this);
    }
  }
}

if(!customElements.get("seito-ryu-musubi")){

  customElements.define(
    "seito-ryu-musubi",
    SeitoRyuMusubiElement
  );
}

/* END OF COMPLETE SEITO-RYU MUSUBI SOURCE */