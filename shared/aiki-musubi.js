/* SEITO-RYU MUSUBI V1.5 — THE LIVING MANUSCRIPT
   46-second ink-wash narrative. Standalone web component.
   Existing orbital geometry; new procedural washi/pigment renderer.
   No external assets, requests, dependencies or institutional changes. */

const TAU = Math.PI * 2;
const CORE_DURATION = 46;

const STYLE = {
  speed:8,
  radiation:.13,
  trails:1,
  sphereFinalRadius:2.75
};

const INK = {
  sumi:"#292722",
  indigo:"#52636e",
  gold:"#b89a57",
  shu:"#b02a20",
  white:"#fff9eb"
};

const BRUSH = '"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
const SERIF = '"Bodoni 72",Baskerville,"Iowan Old Style","Times New Roman",serif';

const clamp = v => Math.max(0,Math.min(1,v));

const smooth = v => {
  const u=clamp(v);
  return u*u*(3-2*u);
};

const lerp = (a,b,t) => a+(b-a)*t;

const random = i => {
  const n=Math.sin(i*127.1+311.7)*43758.5453;
  return n-Math.floor(n);
};

const progress = (s,a,b) => smooth((s-a)/(b-a));

const pulse = (s,a,b) =>
  Math.sin(Math.PI*clamp((s-a)/(b-a)));

/* =====================================================
   PRINCIPAL NARRATIVE
   ===================================================== */

export const STAGES = Object.freeze([
  {
    jp:"気",
    en:"Ki",
    heading:"Ki — Energy",
    meaning:"Created potential.",
    start:0,
    duration:4
  },
  {
    jp:"気結び",
    en:"Ki musubi",
    heading:"Ki musubi",
    meaning:"Energies enter into relationship.",
    start:4,
    duration:10
  },
  {
    jp:"合気産び",
    en:"Aiki Musubi",
    heading:"Aiki Musubi",
    meaning:"Harmonized energies spontaneously generate.",
    start:14,
    duration:22
  },
  {
    jp:"実結び・実産び",
    en:"Mi musubi / Mi Musubi",
    heading:"Fruition",
    meaning:"Cultivated fruition / Generative fruition",
    start:36,
    duration:4
  },
  {
    jp:"聖都",
    en:"Seito",
    heading:"Seito",
    meaning:"A living expression of Aiki Musubi.",
    start:40,
    duration:6
  }
]);

const CAPTIONS = [
  {
    start:0,
    jp:"気",
    heading:"Ki — Energy",
    meaning:"Created potential."
  },
  {
    start:4,
    jp:"気結び",
    heading:"Ki musubi",
    meaning:"Energies enter into relationship."
  },
  {
    start:9,
    jp:"気結び",
    heading:"Ki musubi",
    meaning:"Heaven and Earth connect."
  },
  {
    start:14,
    jp:"気結び",
    heading:"Ki musubi",
    meaning:"Ai descends from Heaven and enters the relationship."
  },
  {
    start:19,
    jp:"合気結び",
    heading:"Ai joins Ki musubi",
    meaning:"Harmony arises through participation."
  },
  {
    start:26,
    jp:"合気産び",
    heading:"Aiki Musubi",
    meaning:"Through their union, the relationship becomes generative."
  },
  {
    start:33,
    jp:"合気産び",
    heading:"Aiki Musubi",
    meaning:"Harmonized energies spontaneously generate."
  },
  {
    start:36,
    jp:"実結び・実産び",
    heading:"Fruition",
    meaning:"Cultivated fruition / Generative fruition"
  },
  {
    start:40,
    jp:"聖都",
    heading:"Seito",
    meaning:"A living expression of Aiki Musubi."
  }
];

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
  }
];

function captionIndex(s){
  let i=0;

  while(
    i+1<CAPTIONS.length &&
    s>=CAPTIONS[i+1].start
  ) i++;

  return i;
}

function captionAge(s,i,key){

  while(
    i>0 &&
    CAPTIONS[i-1][key]===CAPTIONS[i][key]
  ) i--;

  return i===0?1:s-CAPTIONS[i].start;
}

/* =====================================================
   APPROVED CHOREOGRAPHY

    0– 4  Ki
    4– 9  Ki musubi
    9–14  Heaven and Earth
   14–19  Descent of Ai
   19–26  Threefold harmony and relay
   26–33  Generative transformation
   33–36  Completed Aiki Musubi
   36–40  Paired Mi musubis
   40–44  Seito
   44–46  Return

   ===================================================== */

function transformation(s){

  const nucleus=progress(s,16.5,19);
  const harmony=progress(s,19,26);

  return {
    descent:progress(s,14,16.5),

    nucleus,
    absorption:nucleus,

    descendingOpacity:
      progress(s,14,16.5)*(1-nucleus),

    // Axis completes before Ai appears at 14s.

    axis:progress(s,9,12.5),

    relayBirth:progress(s,19,21.5),
    relay:progress(s,21,24),

    landing:progress(s,23.5,26),
    slot:progress(s,21,24),

    relayOpacity:
      progress(s,19,21.5)*
      (1-progress(s,23.5,26)),

    kiPulse:pulse(s,26,28.5),

    muFocus:
      progress(s,27.5,30)*
      (1-progress(s,30.5,33)),

    transmutation:progress(s,29.5,32),
    finalGold:progress(s,30.5,33),

    generativity:progress(s,30.5,33),

    centerPulse:pulse(s,16.5,19),
    releasePulse:pulse(s,19,21.5),

    harmony,
    third:harmony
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

/* Discreet accessibility control */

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

/* Manuscript captions */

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
.fruit-meaning {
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

  color:#927137;
  font-family:var(--am-brush);
}

/* Simultaneous cultivated and generative fruition */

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

  .fruit-meaning {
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

   Created once.
   No image downloads.
   No regeneration on each animation frame.
   ===================================================== */

function rng(seed){

  let v=seed>>>0;

  return()=>{

    v=(Math.imul(v,1664525)+1013904223)>>>0;

    return v/4294967296;
  };
}

function makeWash(kind,variant){

  const n=176;

  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=n;

  const ctx=canvas.getContext("2d");

  const img=ctx.createImageData(n,n);
  const d=img.data;

  const rand=rng(
    731+
    variant*103+
    ({white:1,indigo:2,gold:3}[kind]||0)*997
  );

  const base=
    kind==="indigo"
      ?[62,80,94]
      :kind==="gold"
        ?[166,126,54]
        :[251,245,229];

  for(let y=0;y<n;y++){

    for(let x=0;x<n;x++){

      const u=(x+.5-n/2)/(n/2);
      const v=(y+.5-n/2)/(n/2);

      const a=Math.atan2(v,u);

      // Irregular wet pigment boundaries.

      const edge=
        .88+
        .065*Math.sin(a*3+variant*1.8)+
        .045*Math.cos(a*7-variant)+
        .027*Math.sin(a*13+variant*3);

      const r=Math.hypot(u,v)/edge;

      const grain=rand();

      const cloud=
        .5+
        .25*Math.sin(u*19+v*9+variant)+
        .25*Math.cos(v*24-u*7);

      const body=
        (1-smooth((r-.15)/.84))*
        (.72+.28*cloud);

      // Pigment pooling at the edge.

      const pool=
        Math.exp(
          -Math.pow((r-.79)/.075,2)
        )*.19;

      const feather=
        1-smooth((r-.90)/.14);

      const alpha=clamp(
        (body+pool)*
        feather*
        (.78+.22*grain)
      );

      // Reserved paper and white pigment.

      const stain=
        kind==="white"
          ?smooth((r-.47)/.37)*.56
          :0;

      const idx=(y*n+x)*4;

      for(let k=0;k<3;k++){

        d[idx+k]=
          lerp(
            base[k],
            [139,126,107][k],
            stain
          )+
          (grain-.5)*12;
      }

      d[idx+3]=Math.round(alpha*255);
    }
  }

  ctx.putImageData(img,0,0);

  return canvas;
}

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

  const initial=
    host.hasAttribute("start")
      ?Number(host.getAttribute("start"))
      :(fieldOnly?43:0);

  const start=
    Number.isFinite(initial)
      ?Math.max(
          0,
          Math.min(CORE_DURATION-.01,initial)
        )
      :0;

  root.innerHTML=`

    <style>${CSS}</style>

    <section class="am-shell${fieldOnly?" am-field-only":""}">

      <div id="scene">

        <div id="field-wrap">

          <canvas
            id="paper"
            aria-hidden="true"
          ></canvas>

          <canvas
            id="field"
            role="img"
            aria-label="White and indigo ink enter relationship. Golden Ai descends from Heaven. Aiki Musubi yields cultivated and generative fruition, then Seito."
          ></canvas>

          <button
            id="pause"
            type="button"
            aria-label="Pause animation"
            title="Pause animation"
            ${controls?"":"hidden"}
          >Ⅱ</button>

        </div>

        <div
          id="identity"
          ${fieldOnly?"hidden":""}
        >

          <div id="single">

            <div id="jp" lang="ja">気</div>

            <div id="heading">
              Ki — Energy
            </div>

            <p id="meaning">
              Created potential.
            </p>

          </div>

          <div id="pair" hidden>

            ${FRUITS.map(f=>`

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

          </div>

        </div>

        <span
          id="relay"
          aria-hidden="true"
        >合</span>

      </div>

    </section>

  `;

  const $=id=>root.getElementById(id);

  const cv=$("field");
  const paper=$("paper");

  const c=cv.getContext("2d");
  const pc=paper.getContext("2d");

  if(!c||!pc){

    $("meaning").textContent=
      "Canvas is unavailable in this browser.";

    $("pause").hidden=true;

    return()=>root.replaceChildren();
  }

  let W=340;
  let H=440;

  const stamps=Object.fromEntries(

    ["white","indigo","gold"].map(kind=>[

      kind,

      Array.from(
        {length:3},
        (_,i)=>makeWash(kind,i)
      )

    ])
  );

  const stars=Array.from(
    {length:70},
    (_,i)=>({
      a:i*2.399963,
      u:random(i+400),
      v:.02+random(i+500)*.04
    })
  );

  const seeds=Array.from(
    {length:144},
    (_,i)=>({
      a:i*2.399963,
      p:random(i+800),
      v:.035+random(i+900)*.05,
      size:.7+random(i+950),
      depth:random(i+980)
    })
  );

  /* =====================================================
     和紙 — WASHI

     Subtle grain, tonal variation and embedded fibres.
     ===================================================== */

  function drawPaper(){

    const w=Math.max(1,Math.ceil(W));
    const h=Math.max(1,Math.ceil(H));

    const temp=document.createElement("canvas");

    temp.width=w;
    temp.height=h;

    const p=temp.getContext("2d");

    const im=p.createImageData(w,h);
    const d=im.data;

    const rand=rng(271828);

    for(let y=0;y<h;y++){

      for(let x=0;x<w;x++){

        const grain=(rand()-.5)*11;

        const cloud=
          2.7*Math.sin(x*.031+y*.017)+
          1.6*Math.cos(y*.065-x*.018);

        const edge=
          -2.2*Math.hypot(
            (x-w/2)/w,
            (y-h/2)/h
          );

        const j=(y*w+x)*4;

        const n=grain+cloud+edge;

        d[j]=232+n;
        d[j+1]=215+n;
        d[j+2]=199+n;
        d[j+3]=255;
      }
    }

    p.putImageData(im,0,0);

    p.lineWidth=.45;

    // Fine paper fibres.

    for(let i=0;i<Math.floor(w*h/380);i++){

      const x=rand()*w;
      const y=rand()*h;

      p.strokeStyle=
        rand()>.5
          ?"rgba(122,101,75,.10)"
          :"rgba(255,252,240,.22)";

      p.beginPath();
      p.moveTo(x,y);

      p.quadraticCurveTo(
        x+2,
        y-1,
        x+2+rand()*4,
        y+(rand()-.5)*2
      );

      p.stroke();
    }

    pc.clearRect(0,0,W,H);
    pc.drawImage(temp,0,0,W,H);
  }

  /* =====================================================
     PIGMENT DRAWING PRIMITIVES
     ===================================================== */

  function wash(
    x,y,r,kind,opacity,variant=0
  ){

    if(r<.1||opacity<=.001)return;

    c.globalAlpha=clamp(opacity);

    c.drawImage(
      stamps[kind][variant%3],
      x-r,
      y-r,
      r*2,
      r*2
    );

    c.globalAlpha=1;
  }

  function dot(x,y,r,color,opacity){

    if(opacity<=.001)return;

    c.globalAlpha=clamp(opacity);
    c.fillStyle=color;

    c.beginPath();

    c.ellipse(
      x,y,
      Math.max(.1,r),
      Math.max(.1,r*.75),
      .45,
      0,
      TAU
    );

    c.fill();
    c.globalAlpha=1;
  }

  function glyph(
    value,x,y,size,color,
    opacity=1,
    font=BRUSH
  ){

    if(opacity<=.001)return;

    c.save();

    c.globalAlpha=clamp(opacity);

    c.textAlign="center";
    c.textBaseline="middle";

    c.font=`${size}px ${font}`;
    c.fillStyle=color;

    c.fillText(value,x,y);

    c.restore();
  }

  /* =====================================================
     SUSPENDED PIGMENT

     Original background particle movement.
     Quiet pigment instead of cosmic starlight.
     ===================================================== */

  function drawBackground(X,Y,t){

    c.clearRect(0,0,W,H);

    c.globalCompositeOperation="source-over";

    for(const s of stars){

      const u=
        ((s.u-t*s.v)%1+1)%1;

      const r=
        Math.hypot(W,H)*.67*
        Math.pow(u,1.6);

      const x=X+r*Math.cos(s.a);
      const y=Y+r*Math.sin(s.a);

      dot(
        x,y,
        .35+u*.85,
        "#80725d",
        Math.sin(u*Math.PI)*.20
      );
    }
  }

  /* =====================================================
     天地 — HEAVEN AND EARTH

     Fine gold-pigment axis.
     ===================================================== */

  function drawAxis(X,entrance){

    if(entrance<=.001)return;

    const top=44;
    const bottom=H-44;

    const length=
      (bottom-top)*entrance;

    c.save();

    c.lineCap="round";

    c.strokeStyle="rgba(177,139,65,.22)";
    c.lineWidth=4;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X+.4,top+length);
    c.stroke();

    c.strokeStyle="#a08043";
    c.lineWidth=1.2;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X,top+length);
    c.stroke();

    c.restore();

    wash(
      X,58,15,
      "gold",
      .35*entrance
    );

    dot(
      X,58,2.3,
      "#a08043",
      entrance
    );

    const earth=
      smooth((entrance-.8)/.2);

    wash(
      X,H-58,15,
      "gold",
      .35*earth
    );

    dot(
      X,H-58,2.3,
      "#a08043",
      earth
    );

    glyph(
      "天",X,23,23,
      "#77613c",entrance
    );

    glyph(
      "HEAVEN",X,39,9,
      "#77613c",entrance,SERIF
    );

    glyph(
      "地",X,H-20,23,
      "#77613c",earth
    );

    glyph(
      "EARTH",X,H-37,9,
      "#77613c",earth,SERIF
    );
  }

  /* =====================================================
     DESCENT OF AI
     ===================================================== */

  function drawDescendingAi(X,Y,trans){

    const f=trans.descendingOpacity;

    if(f<=.001)return;

    const y=
      48+(Y-48)*trans.descent;

    const size=
      Math.min(43,W*.12)*
      (1-.65*trans.absorption);

    wash(
      X,y,
      52*(1-.35*trans.absorption),
      "gold",
      .53*f,
      1
    );

    glyph(
      "合",X,y,size,
      "#80602c",f
    );
  }

  /* =====================================================
     ORGANIC CONCENTRIC WASHES
     ===================================================== */

  function ringPath(X,Y,r,variant){

    c.beginPath();

    for(let j=0;j<=96;j++){

      const a=j/96*TAU;

      const rr=r*(
        1+
        .007*Math.sin(a*7+variant)+
        .004*Math.cos(a*13-variant)
      );

      const x=X+rr*Math.cos(a);
      const y=Y+rr*Math.sin(a);

      if(j===0)c.moveTo(x,y);
      else c.lineTo(x,y);
    }

    c.closePath();
  }

  function pearlRing(
    X,Y,R,u,k,opacity,t
  ){

    const radius=
      R*(1.95+u*1.16);

    const fade=
      Math.sin(Math.PI*u)*
      STYLE.radiation*
      opacity;

    if(fade<=.001)return;

    c.save();

    ringPath(X,Y,radius,k);

    c.strokeStyle=
      `rgba(129,119,102,${fade*.45})`;

    c.lineWidth=5;
    c.stroke();

    c.strokeStyle=
      `rgba(151,124,76,${fade*1.7})`;

    c.lineWidth=1.2;
    c.stroke();

    c.restore();
  }

  /* =====================================================
     GOLDEN NUCLEUS AND EXPANDING WASH
     ===================================================== */

  function sphereRadius(R,growth){

    return R*(
      .15+
      (STYLE.sphereFinalRadius-.15)*growth
    );
  }

  function drawGoldenSphere(
    X,Y,R,growth,opacity,t,
    formation=1
  ){

    if(
      opacity<=.001||
      formation<=.001
    )return;

    const radius=
      sphereRadius(R,growth)*
      (.99+.01*Math.sin(t*.7))*
      formation;

    const transparency=
      1-.88*smooth(growth*2);

    wash(
      X,Y,
      radius*1.28,
      "gold",
      (.22+growth*.14)*opacity,
      1
    );

    wash(
      X,Y,
      radius,
      "gold",
      (.72*transparency+growth*.14)*opacity,
      0
    );

    if(growth>.001){

      c.save();

      ringPath(X,Y,radius,3);

      c.strokeStyle=
        `rgba(166,126,54,${.24*growth*opacity})`;

      c.lineWidth=3;
      c.stroke();

      c.strokeStyle=
        `rgba(146,111,50,${.36*growth*opacity})`;

      c.lineWidth=.9;
      c.stroke();

      c.restore();
    }

    wash(
      X,Y,
      Math.max(R*.2,radius*.65),
      "gold",
      .16*growth*opacity,
      2
    );
  }

  /* =====================================================
     GENERATIVE GOLD PIGMENT
     ===================================================== */

  function drawFruit(
    X,Y,R,growth,opacity,t
  ){

    if(opacity<=.001)return;

    for(let i=0;i<seeds.length;i++){

      const p=seeds[i];

      const extra=
        i<46
          ?1
          :smooth(
            growth*2-
            (i-46)/(seeds.length-46)
          );

      const u=
        (t*p.v+p.p)%1;

      const a=
        p.a+u*.65+t*.02;

      const r=
        R*(.13+u*(2.4+growth*.65));

      const x=X+r*Math.cos(a);

      const y=
        Y+r*Math.sin(a)*
        (.88+p.depth*.12);

      const f=
        Math.pow(Math.sin(u*Math.PI),.8)*
        opacity*extra;

      wash(
        x,y,
        3+p.size*1.6,
        "gold",
        f*.19,
        i%3
      );

      dot(
        x,y,
        p.size*(.7+u*.5),
        i%3===0?"#a3823e":"#bd9b53",
        f*.8
      );
    }
  }

  /* =====================================================
     THE LIVING THREEFOLD FIELD

     Original orbital geometry.
     Original perspective.
     Original phase relationships.
     Original rotational speed.

     New pigment-based rendering.
     ===================================================== */

  function drawLivingField({
    X,Y,t,
    join=1,
    harmony=1,
    generativity=1,
    nucleus=generativity,
    axis=1,
    growth=0,
    fruitGrowth=growth,
    trans=null,
    third=0
  }){

    const R=
      Math.min(W*.165,H*.145);

    const angle=t*.58;

    const tilt=
      1.13+.08*Math.sin(t*.05);

    const orbit=
      R*(1.6-.6*harmony);

    function project(a,r=orbit){

      const z=
        r*Math.sin(a)*Math.cos(tilt);

      const s=
        520/(520-z);

      return {
        x:X+r*Math.cos(a)*s,
        y:Y+r*Math.sin(a)*Math.sin(tilt)*s,
        z,
        s
      };
    }

    if(growth>.001){

      drawGoldenSphere(
        X,Y,R,growth,nucleus,t
      );
    }

    if(harmony>.001){

      for(let k=0;k<3;k++){

        pearlRing(
          X,Y,
          R*(1+growth*.14),
          (t*.045+k/3)%1,
          k,harmony,t
        );
      }
    }

    drawAxis(X,axis);

    const phases=[
      Math.PI/6*third,
      Math.PI-Math.PI/6*third,
      Math.PI*1.5
    ];

    const colors=[
      "white",
      "indigo",
      "gold"
    ];

    /* Tapered pigment trails */

    for(let i=0;i<3;i++){

      const strength=
        i===2?third:1;

      if(strength<=.001)continue;

      const radius=
        i===2?orbit*third:orbit;

      for(let j=76;j>=1;j--){

        const u=j/76;

        const rr=
          radius+
          R*.91*
          Math.sin(u*Math.PI/2)*
          (i===2?third:1);

        const p=project(

          angle+
          phases[i]-
          u*Math.PI*
          (1-third/3)*
          STYLE.trails,

          rr
        );

        const size=
          R*(
            .035+
            .67*Math.pow(1-u,1.15)
          );

        const f=
          Math.pow(1-u,.65)*
          STYLE.trails*
          join*
          strength;

        wash(
          p.x,p.y,
          size*1.3,
          colors[i],
          f*.125,
          j%3
        );

        if(j%2===0){

          wash(
            p.x,p.y,
            size*.65,
            colors[i],
            f*.045,
            (j+1)%3
          );
        }

        if(i!==2&&generativity>0){

          wash(
            p.x,p.y,
            size*.85,
            "gold",
            f*generativity*.032,
            j%3
          );
        }
      }
    }

    /* Original rotating Ki and Ai centers */

    const pair=[0,1,2]

      .filter(
        i=>i!==2||third>.001
      )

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
          Math.sin(t*.2+i)*8;

        const fy=
          Y+(i?-1:1)*R*.8+
          Math.cos(t*.2+i)*8;

        return {
          x:fx+(p.x-fx)*join,
          y:fy+(p.y-fy)*join,
          z:p.z*join,
          s:1+(p.s-1)*join,
          i,
          strength:1
        };

      })

      .sort((a,b)=>a.z-b.z);

    for(const p of pair){

      const r=R*p.s;

      const kind=colors[p.i];
      const f=p.strength;

      wash(
        p.x,p.y,
        r*1.25,
        kind,
        .56*f,
        p.i
      );

      wash(
        p.x,p.y,
        r*.84,
        kind,
        .52*f,
        (p.i+1)%3
      );

      if(p.i!==2){

        wash(
          p.x,p.y,
          r*1.05,
          "gold",
          generativity*.12
        );
      }

      glyph(
        p.i===2?"合":"気",

        p.x,
        p.y+r*.04,

        r*.76,

        p.i===1
          ?"#f7eee0"
          :p.i===2
            ?"#775724"
            :"#514a3f",

        f
      );
    }

    /* Golden generative center */

    if(nucleus>.001){

      wash(
        X,Y,
        R*.72,
        "gold",
        (.38+growth*.12)*nucleus,
        1
      );

      wash(
        X,Y,
        R*2.15,
        "gold",
        generativity*.08*
        (.96+.04*Math.sin(t*.23)),
        2
      );

      wash(
        X,Y,
        R*.36,
        "gold",
        .76*nucleus*(1-growth*.5)
      );

      wash(
        X,Y,
        R*.19,
        "white",
        .62*nucleus*(1-growth*.65)
      );

      if(growth<=.001){

        drawGoldenSphere(
          X,Y,R,0,nucleus,t,
          trans?trans.nucleus:1
        );
      }
    }

    if(generativity>.001){

      drawFruit(
        X,Y,R,
        fruitGrowth,
        generativity,
        t
      );
    }

    /* Original transformation pulses */

    if(trans){

      wash(
        X,Y,
        R*1.15,
        "gold",
        trans.centerPulse*.45,
        2
      );

      wash(
        X,Y,
        R*.4,
        "white",
        trans.centerPulse*.65
      );

      wash(
        X,Y,
        R*.8,
        "gold",
        trans.releasePulse*.3,
        1
      );

      drawDescendingAi(X,Y,trans);
    }
  }

  /* =====================================================
     NARRATIVE CONTROLLER
     ===================================================== */

  const jp=$("jp");
  const heading=$("heading");
  const meaning=$("meaning");
  const relay=$("relay");
  const scene=$("scene");
  const pause=$("pause");
  const single=$("single");
  const pairBlock=$("pair");

  let clock=
    reduced.matches?43:start;

  let renderTime=clock;

  let previous=0;
  let frame=0;
  let lastDraw=0;

  let paused=
    reduced.matches||
    host.getAttribute("autoplay")==="false";

  let visible=
    typeof IntersectionObserver==="undefined";

  let disposed=false;

  function fitTitle(text){

    jp.style.fontSize=`${Math.min(
      46,
      Math.max(19,W*.12),
      Math.max(
        19,
        (W-12)/
        Math.max(1,Array.from(text).length)
      )
    )}px`;
  }

  /* =====================================================
     INK-REVEAL TEXT TRANSITIONS

     Japanese: 0.65 seconds.
     English:  0.45 seconds.

     Only changed lines reveal.
     Unchanged lines remain stationary.
     No additional narrative delays.
     ===================================================== */

  function reveal(el,age,brush=false){

    const p=
      reduced.matches
        ?1
        :progress(
          age,
          0,
          brush ? .65 : .45
        );

    el.style.opacity=
      String(.22+.78*p);

    el.style.filter=
      p>=.999
        ?"none"
        :`blur(${(1-p)*(brush?2:1)}px)`;

    el.style.transform=
      p>=.999
        ?"none"
        :`translateY(${(1-p)*(brush?2:1)}px)`;
  }

  function setText(el,value){

    if(el.textContent!==value){

      el.textContent=value;
    }
  }

  function showPair(s){

    single.hidden=true;
    pairBlock.hidden=false;

    // Both inscriptions emerge simultaneously.

    reveal(pairBlock,s-36,true);
  }

  function showSingle(){

    single.hidden=false;
    pairBlock.hidden=true;
  }

  function updateEnglish(s,i){

    const cap=CAPTIONS[i];

    setText(heading,cap.heading);
    setText(meaning,cap.meaning);

    reveal(
      heading,
      captionAge(s,i,"heading")
    );

    reveal(
      meaning,
      captionAge(s,i,"meaning")
    );
  }

  function title(s,i){

    const cap=CAPTIONS[i];

    showSingle();

    if(jp.dataset.key!==cap.jp){

      jp.textContent=cap.jp;
      jp.dataset.key=cap.jp;
    }

    fitTitle(cap.jp);

    reveal(
      jp,
      captionAge(s,i,"jp"),
      true
    );

    updateEnglish(s,i);
  }

  /* =====================================================
     JAPANESE TITLE TRANSFORMATION

     気結び → 合気結び → 合気産び
     ===================================================== */

  function transformTitle(trans,s,i){

    showSingle();

    if(jp.dataset.key!=="transform"){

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

    reveal(jp,1,true);

    fitTitle("合気産び");

    const ai=$("ai");
    const mu=$("mu");
    const ki=$("ki");

    ai.style.width=
      trans.slot+"em";

    ai.style.opacity=
      trans.landing;

    $("old").style.opacity=
      1-trans.transmutation;

    $("new").style.opacity=
      trans.transmutation;

    /* Ki receives gold illumination */

    ki.style.color=`rgb(
      ${Math.round(lerp(176,160,trans.kiPulse))},
      ${Math.round(lerp(42,119,trans.kiPulse))},
      ${Math.round(lerp(32,46,trans.kiPulse))}
    )`;

    ki.style.textShadow=
      trans.kiPulse>.001
        ?`0 0 ${trans.kiPulse*9}px rgba(184,154,87,.55)`
        :"none";

    /* Vermilion transmutation */

    const accent=
      trans.muFocus;

    const transformed=
      trans.transmutation>.001||
      accent>.001;

    mu.style.color=
      transformed
        ?`rgb(
          ${Math.round(lerp(146,190,accent))},
          ${Math.round(lerp(113,45,accent))},
          ${Math.round(lerp(55,32,accent))}
        )`
        :"var(--am-shu)";

    mu.style.textShadow=
      accent>.001
        ?`0 0 ${accent*8}px rgba(176,42,32,.30)`
        :trans.finalGold>.001
          ?"0 0 4px rgba(184,154,87,.25)"
          :"none";

    mu.style.transform=
      reduced.matches
        ?"none"
        :`scale(${1+.18*accent})`;

    /* Gold pigment settles back into vermilion. */

    if(s>=33){

      const q=
        reduced.matches
          ?1
          :progress(s,33,33.65);

      mu.style.color=`rgb(
        ${Math.round(lerp(146,176,q))},
        ${Math.round(lerp(113,42,q))},
        ${Math.round(lerp(55,32,q))}
      )`;

      mu.style.textShadow="none";
    }

    updateEnglish(s,i);

    /* Ai travels from the nucleus into the inscription */

    if(
      trans.relayOpacity>.001&&
      !fieldOnly
    ){

      const a=
        ai.getBoundingClientRect();

      const rect=
        scene.getBoundingClientRect();

      const x=lerp(
        W/2,

        a.left-rect.left+a.width/2,

        smooth((trans.relay-.42)/.58)
      );

      const y=lerp(
        H*.48,

        a.top-rect.top+a.height/2,

        trans.relay
      );

      relay.style.fontSize=lerp(

        Math.min(43,W*.12),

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

    const s=clock;

    const t=renderTime*STYLE.speed;

    const X=W/2;
    const Y=H*.48;

    const i=captionIndex(s);

    drawBackground(X,Y,t);

    relay.style.opacity=0;

    /* Pigment fades into paper at the loop boundary.
       The paper itself remains stationary. */

    cv.style.opacity=
      reduced.matches
        ?1
        :1-progress(s,44,46);

    /* =========================================
       気 AND 気結び

       No opening fade.
       ========================================= */

    if(s<9){

      drawLivingField({
        X,Y,t,

        join:progress(s,4,7),

        harmony:0,
        generativity:0,
        axis:0
      });

      title(s,i);
    }

    /* =========================================
       HEAVEN AND EARTH
       DESCENT OF AI
       THREEFOLD HARMONY
       GENERATIVE TRANSFORMATION
       ========================================= */

    else if(s<33.65){

      const trans=
        transformation(s);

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

      transformTitle(trans,s,i);
    }

    /* =========================================
       COMPLETED AIKI MUSUBI
       PAIRED FRUITION
       SEITO
       ========================================= */

    else{

      const growth=
        progress(s,40,42.5);

      /*
       * 36–40 seconds:
       *
       * Both forms of fruition emerge together.
       * Gold pigment begins to multiply.
       *
       * 40–44 seconds:
       *
       * Seito manifests.
       * The encompassing gold wash expands.
       */

      const fruitGrowth=
        .65*progress(s,36,39)+
        .35*growth;

      drawLivingField({
        X,Y,t,

        join:1,
        harmony:1,
        generativity:1,
        nucleus:1,
        axis:1,
        third:1,

        growth,
        fruitGrowth
      });

      if(s>=36&&s<40){

        showPair(s);

      }else{

        title(s,i);
      }
    }

    const label=
      paused
        ?"Resume animation"
        :"Pause animation";

    setText(
      pause,
      paused?"▶":"Ⅱ"
    );

    pause.setAttribute(
      "aria-label",
      label
    );

    pause.title=label;
  }

  /* =====================================================
     RESPONSIVE CANVAS
     ===================================================== */

  function resize(){

    if(disposed)return;

    W=
      cv.clientWidth||
      host.clientWidth||
      340;

    H=
      cv.clientHeight||
      350;

    const d=Math.min(
      window.devicePixelRatio||1,
      2
    );

    for(const canvas of [cv,paper]){

      canvas.width=
        Math.round(W*d);

      canvas.height=
        Math.round(H*d);
    }

    c.setTransform(d,0,0,d,0,0);
    pc.setTransform(d,0,0,d,0,0);

    drawPaper();
    draw();
  }

  /* =====================================================
     CONTINUOUS LOCAL PLAYBACK

     No repeated downloads.
     No external media stream.

     Suspends when outside the viewport
     or the browser becomes inactive.
     ===================================================== */

  function canAnimate(){

    return (
      !disposed&&
      !paused&&
      visible&&
      !document.hidden
    );
  }

  function stop(){

    if(frame){

      cancelAnimationFrame(frame);
    }

    frame=0;
    previous=0;
    lastDraw=0;
  }

  function schedule(){

    if(!frame&&canAnimate()){

      frame=requestAnimationFrame(tick);
    }
  }

  function updatePlayback(){

    if(canAnimate()){

      schedule();

    }else{

      stop();
    }
  }

  function tick(now){

    frame=0;

    if(!canAnimate()){

      previous=0;
      return;
    }

    const dt=
      previous

        ?Math.min(
          .05,
          Math.max(
            0,
            (now-previous)/1000
          )
        )

        :0;

    previous=now;

    clock+=dt;
    renderTime+=dt;

    /* 46-second continuous repetition */

    if(clock>=CORE_DURATION){

      clock%=CORE_DURATION;
      renderTime=clock;
    }

    /* Approximately 30 frames per second */

    if(now-lastDraw>=30){

      draw();
      lastDraw=now;
    }

    schedule();
  }

  pause.onclick=()=>{

    paused=!paused;

    draw();
    updatePlayback();
  };

  /* =====================================================
     REDUCED MOTION
     ===================================================== */

  const onMotion=()=>{

    if(reduced.matches){

      paused=true;

      clock=43;
      renderTime=clock;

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

        updatePlayback();

      },{
        threshold:.01
      })

      :null;

  intersection?.observe(scene);

  const onVisibility=
    ()=>updatePlayback();

  document.addEventListener(
    "visibilitychange",
    onVisibility
  );

  window.addEventListener(
    "resize",
    resize
  );

  const onFonts=()=>{

    if(!disposed)draw();
  };

  document.fonts?.ready.then(onFonts);

  resize();
  updatePlayback();

  /* =====================================================
     COMPONENT CLEANUP
     ===================================================== */

  return()=>{

    disposed=true;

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

export class SeitoRyuMusubiElement extends HTMLElement{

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
    name,oldValue,newValue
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

/* END — V1.5 THE LIVING MANUSCRIPT */