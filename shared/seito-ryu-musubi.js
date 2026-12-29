/* SEITO-RYU MUSUBI V1.9.2
   THE SEED OF THE HOLY CITY
   84-second bilingual illuminated folio.
   Continuous motion, refined Mu transformation.
   English/Japanese toggle and previous-event navigation.
   No dependencies or institutional changes. */

const TAU=Math.PI*2;
const CORE_DURATION=84;
const STYLE={speed:8,radiation:.13,trails:1,sphereFinalRadius:2.75};
const INK={sumi:"#292722",indigo:"#52636e",gold:"#d9b34c",shu:"#b02a20",white:"#fff9eb"};

const BRUSH='"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
const SERIF='"Bodoni 72",Baskerville,"Iowan Old Style","Times New Roman",serif';

const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const u=clamp(v);return u*u*(3-2*u);};
const lerp=(a,b,t)=>a+(b-a)*t;
const random=i=>{const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const progress=(s,a,b)=>smooth((s-a)/(b-a));
const pulse=(s,a,b)=>Math.sin(Math.PI*clamp((s-a)/(b-a)));

/* PRINCIPAL TITLES */

export const STAGES=Object.freeze([
  {
    jp:"聖都流",
    en:"Seito-ryū",
    heading:"Seito-ryū",
    meaning:"The generative birth of Seito-ryū.",
    start:0,
    duration:4
  },
  {
    jp:"気",
    en:"Ki",
    heading:"Ki — Energy",
    meaning:"Created potential energy.",
    start:4,
    duration:6
  },
  {
    jp:"気結び",
    en:"Ki musubi",
    heading:"Ki musubi",
    meaning:"Energies enter into relationship.",
    start:10,
    duration:30.5
  },
  {
    jp:"合気結び",
    en:"Aiki musubi",
    heading:"Aiki musubi",
    meaning:"Ai joins Ki musubi, bringing the relationship into harmony.",
    start:40.5,
    duration:11
  },
  {
    jp:"合気産び",
    en:"Aiki Musubi",
    heading:"Aiki Musubi",
    meaning:"Harmonized energies spontaneously bear fruit.",
    start:51.5,
    duration:13.5
  },
  {
    jp:"実結び・実産び",
    en:"Mi musubi / Mi Musubi",
    heading:"Mi musubi / Mi Musubi",
    meaning:"Fruition through cultivation and spontaneous generation.",
    start:65,
    duration:10
  },
  {
    jp:"聖都",
    en:"Seito",
    heading:"Seito — The Holy City",
    meaning:"Together, these fruits give rise to the seed of the Holy City.",
    start:75,
    duration:9
  }
]);

/* BILINGUAL NARRATION */

const CAPTIONS=[
  {
    start:0,
    meaning:"The generative birth of Seito-ryū.",
    ja:"合気産びによる聖都流の誕生。"
  },
  {
    start:4,
    meaning:"Created potential energy.",
    ja:"創造された潜在的なエネルギー。"
  },
  {
    start:10,
    meaning:"Energies enter into relationship.",
    ja:"気と気が結び合う。"
  },
  {
    start:18,
    meaning:"Heaven and Earth connect, bringing the relationship into alignment with celestial order.",
    ja:"天地がつながり、その関係が天の理に沿い始める。",
    axisLabels:true
  },
  {
    start:30,
    meaning:"Ai emerges.",
    ja:"合が生まれる。"
  },
  {
    start:35,
    meaning:"Ai joins Ki musubi, bringing the relationship into harmony.",
    ja:"合が気結びに加わり、調和が生まれる。"
  },
  {
    start:44,
    meaning:"Through their union, the relationship becomes generative.",
    ja:"その結びが、産み出す働きへと変わる。"
  },
  {
    start:58,
    meaning:"Harmonized energies spontaneously bear fruit.",
    ja:"調和した気は、おのずと実を結ぶ。",
    annotation:"実 — Mi · Fruit",
    annotationJa:"実"
  },
  {
    start:65,
    meaning:"Fruition through cultivation and spontaneous generation.",
    ja:"培われる実りと、おのずと生まれる実り。"
  },
  {
    start:75,
    meaning:"Together, these fruits give rise to the seed of the Holy City.",
    ja:"二つの実りが、聖都の種となる。"
  }
];

const FRUITS=[
  {
    jp:"実結び",
    en:"Mi musubi",
    meaning:"Cultivated fruition",
    ja:"培われる実り"
  },
  {
    jp:"実産び",
    en:"Mi Musubi",
    meaning:"Generative fruition",
    ja:"おのずと生まれる実り"
  }
];

function indexAt(items,s){
  let i=0;
  while(i+1<items.length&&s>=items[i+1].start)i++;
  return i;
}

/* =====================================================
   84-SECOND CHOREOGRAPHY

    0–4    Living prologue
    4–10   Ki
   10–18   Relationship
   18–30   Heavenly Pillar and Golden Bridge
   30–35   Emergence of Ai
   35–44   Harmony and relay
   44–58   Generative transformation
   58–65   Birth of fruits
   65–73   Paired fruition
   73–75   Return of the two seeds
   75–82   Seed of the Holy City
   82–84   Dissolve
   ===================================================== */

function transformation(s){

  const nucleus=progress(s,33,34.6);
  const harmony=progress(s,32.2,34.5);

  return {
    nucleus,
    axis:progress(s,18.8,25),
    pillar:progress(s,18.8,25),
    aiPresence:progress(s,30.8,32.2),

    relayBirth:progress(s,35.7,36.6),
    relay:progress(s,36.6,39.6),

    landing:progress(s,39.1,40.5),
    slot:progress(s,36.6,39.6),

    relayOpacity:
      progress(s,35.7,36.6)*
      (1-progress(s,39.1,40.5)),

    /* Refined 14-second Mu sequence */

    kiPulse:pulse(s,44,46),

    muFocus:
      progress(s,46,47.5)*
      (1-progress(s,53,55)),

    oldOpacity:1-progress(s,49,50.2),
    newOpacity:progress(s,50,51.5),

    finalGold:progress(s,53,55),

    generativity:progress(s,56,63.8),

    centerPulse:pulse(s,32.2,34.6),
    releasePulse:pulse(s,35.7,36.6),

    harmony,
    third:harmony
  };
}

/* DIRECTED VISUAL ATTENTION */

const LAYERS=[
  "background","orbit","axis","rings",
  "nucleus","fruit","title"
];

const FOCUS=[
  [4,10,{background:.35}],
  [10,18,{background:.35}],

  [18,30,{
    background:.35,
    orbit:.35
  }],

  [30,35,{
    background:.35,
    axis:.72,
    rings:.35,
    nucleus:.65
  }],

  [35,44,{
    background:.35,
    orbit:.35,
    axis:.68,
    rings:.35,
    nucleus:.5
  }],

  [44,58,{
    background:.35,
    orbit:.35,
    axis:.65,
    rings:.35,
    nucleus:.35,
    fruit:.35
  }],

  [58,65,{
    background:.35,
    orbit:.35,
    axis:.65,
    rings:.35,
    nucleus:.7
  }],

  [65,75,{
    background:.35,
    orbit:.35,
    axis:.65,
    rings:.35,
    nucleus:.35,
    fruit:.35
  }],

  [75,82,{
    background:.45,
    orbit:.65,
    axis:.8,
    rings:.55,
    fruit:.85
  }]
];

function attention(s){

  const out=Object.fromEntries(
    LAYERS.map(k=>[k,1])
  );

  for(const [a,b,weights] of FOCUS){

    if(s<a||s>=b)continue;

    const p=
      progress(s,a,a+1.1)*
      (1-progress(s,b-1.8,b-.4));

    for(const k of Object.keys(weights)){
      out[k]=lerp(1,weights[k],p);
    }
  }

  /* Isolate Mu without slowing the living field. */

  const q=
    progress(s,45.5,47.5)*
    (1-progress(s,54,56));

  const muWeights={
    background:.12,
    orbit:.16,
    axis:.38,
    rings:.12,
    nucleus:.16,
    fruit:.12
  };

  for(const k of Object.keys(muWeights)){
    out[k]=lerp(out[k],muWeights[k],q);
  }

  return out;
}

/* Normal uninterrupted movement. */

function motionTime(s,k){
  return STYLE.speed*s;
}

/* =====================================================
   COMPACT BILINGUAL ILLUMINATED FOLIO
   ===================================================== */

const CSS=`

:host{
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

*,*::before,*::after{
  box-sizing:border-box;
}

[hidden]{
  display:none!important;
}

.am-shell{
  width:100%;
  min-width:0;
  overflow:hidden;
  background:var(--am-paper);
  color:var(--am-ink);
  font-family:var(--am-serif);
  text-align:center;
  line-height:1.45;
}

#scene,#field-wrap{
  position:relative;
  width:100%;
}

#field-wrap{
  background:var(--am-paper);
  isolation:isolate;
}

#paper{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
}

#field{
  position:relative;
  display:block;
  width:100%;
  height:clamp(250px,82vw,440px);
  background:transparent;
}

/* Styled language and playback controls */

#language,#playback{
  position:absolute;
  top:8px;
  z-index:3;
  display:flex;
  gap:4px;
}

#language{
  left:8px;
}

#playback{
  right:8px;
}

.am-control{
  display:grid;
  place-items:center;
  min-width:44px;
  height:44px;
  padding:0 7px;
  border:1px solid var(--am-shu);
  border-radius:3px;
  background:#f2e7dbdb;
  color:var(--am-shu);
  font:600 14px/1 var(--am-serif);
  cursor:pointer;
  touch-action:manipulation;
}

.am-control svg{
  width:21px;
  height:21px;
  fill:none;
  stroke:currentColor;
  stroke-width:1.8;
  stroke-linecap:round;
  stroke-linejoin:round;
}

.am-control:hover:not(:disabled):not([aria-pressed="true"]){
  background:#f8ecdf;
}

.am-control:focus-visible{
  outline:2px solid var(--am-shu);
  outline-offset:2px;
}

.am-control[aria-pressed="true"]{
  background:var(--am-shu);
  color:#fff9eb;
}

.am-control:disabled{
  opacity:.38;
  cursor:default;
}

/* Japanese narration typography */

.am-shell[lang="ja"] #meaning,
.am-shell[lang="ja"] .fruit-meaning,
.am-shell[lang="ja"] #annotation,
.am-shell[lang="ja"] #pillar-label,
.am-shell[lang="ja"] #bridge-label{
  font-family:
    "Hiragino Mincho ProN",
    "Yu Mincho",
    "Noto Serif CJK JP",
    serif;
  line-height:1.5;
}

#annotation{
  position:absolute;
  bottom:12px;
  left:12px;
  max-width:38%;
  z-index:1;
  pointer-events:none;
  color:#92743e;
  font:normal 600 clamp(13px,3.7vw,16px)/1.25 var(--am-serif);
  text-align:left;
  opacity:0;
}

#pillar-label,#bridge-label{
  position:absolute;
  left:12px;
  max-width:36%;
  z-index:1;
  pointer-events:none;
  color:#94701f;
  font:normal 600 clamp(13px,3.7vw,16px)/1.25 var(--am-serif);
  text-align:left;
  opacity:0;
}

#pillar-label{
  top:58px;
}

#bridge-label{
  bottom:12px;
}

/* Upright compact narration */

#narration{
  display:grid;
  place-items:center;
  min-height:70px;
  padding:5px 12px 8px;
  background:var(--am-paper);
}

#identity{
  display:grid;
  align-items:center;
  min-height:108px;
  padding:10px 8px 12px;
  background:var(--am-paper);
  border-top:1px solid #c5b19b80;
}

#single{
  display:grid;
  justify-items:center;
  gap:3px;
  min-width:0;
}

#jp,.fruit-jp{
  font-family:var(--am-brush);
  font-size:clamp(30px,9vw,46px);
  line-height:1.3;
  white-space:nowrap;
  color:var(--am-shu);
  font-weight:400;
}

#jp{
  min-height:1.3em;
  max-width:100%;
}

#jp span{
  display:inline-block;
}

#heading,.fruit-en{
  font-family:var(--am-serif);
  font-size:21px;
  line-height:1.25;
  letter-spacing:.025em;
  color:var(--am-ink);
  max-width:100%;
  overflow-wrap:anywhere;
}

#meaning,.fruit-meaning{
  margin:0;
  color:var(--am-muted);
  font-family:var(--am-serif);
  font-style:normal;
  font-size:17px;
  line-height:1.4;
}

#meaning{
  color:#292722;
  font-weight:600;
  font-size:clamp(19px,5.2vw,21px);
  line-height:1.3;
  max-width:600px;
}

#ai{
  text-align:center;
  overflow:visible;
}

#mu{
  position:relative;
  width:1em;
  height:1.3em;
  vertical-align:bottom;
  transform-origin:center;
}

#jp #mu span{
  position:absolute;
  inset:0;
  display:grid;
  place-items:center;
  transform-origin:center;
}

#mi-overlay{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
  z-index:2;
}

.fruit-mi{
  display:inline-block;
  transform-origin:center;
}

#relay{
  position:absolute;
  top:0;
  left:0;
  opacity:0;
  pointer-events:none;
  z-index:2;
  color:#8d2c24;
  font-family:var(--am-brush);
}

#pair{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
  width:100%;
  max-width:520px;
  margin:auto;
}

.fruit{
  display:grid;
  justify-items:center;
  align-content:start;
  gap:3px;
  min-width:0;
  padding:3px 2px;
}

.fruit+.fruit{
  border-left:1px solid #b8a68e66;
}

.fruit-jp{
  color:#a77c22;
  font-size:clamp(27px,8vw,40px);
}

.fruit-en{
  font-size:20px;
}

.fruit-meaning{
  font-size:16px;
}

.am-field-only #field{
  height:clamp(250px,82vw,390px);
}

@media(max-width:390px){

  #field{
    height:clamp(245px,78vw,305px);
  }

  #identity{
    min-height:104px;
  }

  #narration{
    min-height:70px;
  }

  #heading{
    font-size:19px;
  }

  .fruit-en{
    font-size:18px;
  }

  .fruit-meaning{
    font-size:15px;
  }
}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    transition:none!important;
  }
}

`;

/* PROCEDURAL WASHI AND PIGMENT */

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
    731+variant*103+
    ({white:1,indigo:2,gold:3,shu:4}[kind]||0)*997
  );

  const base=
    kind==="indigo"?[62,80,94]:
    kind==="gold"?[217,179,76]:
    kind==="shu"?[176,42,32]:
    [251,245,229];

  for(let y=0;y<n;y++){

    for(let x=0;x<n;x++){

      const u=(x+.5-n/2)/(n/2);
      const v=(y+.5-n/2)/(n/2);
      const a=Math.atan2(v,u);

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

      const pool=
        Math.exp(-Math.pow((r-.79)/.075,2))*.19;

      const feather=
        1-smooth((r-.90)/.14);

      const alpha=
        clamp((body+pool)*feather*(.78+.22*grain));

      const stain=
        kind==="white"
          ?smooth((r-.47)/.37)*.56
          :0;

      const idx=(y*n+x)*4;

      for(let k=0;k<3;k++){

        d[idx+k]=
          lerp(base[k],[139,126,107][k],stain)+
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

  const reduced=
    window.matchMedia("(prefers-reduced-motion: reduce)");

  const initial=
    host.hasAttribute("start")
      ?Number(host.getAttribute("start"))
      :(fieldOnly?81:0);

  const start=
    Number.isFinite(initial)
      ?Math.max(0,Math.min(CORE_DURATION-.01,initial))
      :0;

  /* Independent language preference */

  const LANG_KEY="seito-ryu-musubi-language";

  let language="en";

  try{
    if(localStorage.getItem(LANG_KEY)==="ja"){
      language="ja";
    }
  }catch{}

  const tr=(en,ja)=>language==="ja"?ja:en;

  const icons={
    back:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>',

    pause:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14m6-14v14"/></svg>',

    play:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>'
  };

  root.innerHTML=`

    <style>${CSS}</style>

    <section
      id="shell"
      lang="${language}"
      class="am-shell${fieldOnly?" am-field-only":""}"
    >

      <div id="scene">

        <div id="field-wrap">

          <canvas
            id="paper"
            aria-hidden="true"
          ></canvas>

          <canvas
            id="field"
            role="img"
            aria-label="White and indigo ink enter relationship. The Golden Bridge and Heavenly Pillar appear together. Vermilion Ai emerges at its centre. The fruits of the two Mi musubis unite to form the seed of Seito."
          ></canvas>

          <div id="annotation" aria-hidden="true"></div>

          <div id="pillar-label" aria-hidden="true">
            The Heavenly Pillar
          </div>

          <div id="bridge-label" aria-hidden="true">
            The Golden Bridge
          </div>

          <div
            id="language"
            role="group"
            ${fieldOnly?"hidden":""}
          >

            <button
              id="lang-en"
              class="am-control"
              type="button"
              lang="en"
              aria-label="English"
            >EN</button>

            <button
              id="lang-ja"
              class="am-control"
              type="button"
              lang="ja"
              aria-label="日本語"
            >日本語</button>

          </div>

          <div
            id="playback"
            role="group"
            ${controls?"":"hidden"}
          >

            <button
              id="back"
              class="am-control"
              type="button"
            >${icons.back}</button>

            <button
              id="pause"
              class="am-control"
              type="button"
            >${icons.pause}</button>

          </div>

        </div>

        <div id="narration" ${fieldOnly?"hidden":""}>

          <p id="meaning">
            Created potential energy.
          </p>

        </div>

        <div id="identity" ${fieldOnly?"hidden":""}>

          <div id="single">

            <div id="jp" lang="ja">気</div>

            <div id="heading">Ki — Energy</div>

          </div>

          <div id="pair" hidden>

            ${FRUITS.map((f,i)=>`

              <div class="fruit">

                <div class="fruit-jp" lang="ja"><span id="mi-${i}" class="fruit-mi">実</span>${f.jp.slice(1)}</div>

                <div
                  id="fruit-en-${i}"
                  class="fruit-en"
                >${f.en}</div>

                <p
                  id="fruit-meaning-${i}"
                  class="fruit-meaning"
                >${f.meaning}</p>

              </div>

            `).join("")}

          </div>

        </div>

        <canvas
          id="mi-overlay"
          aria-hidden="true"
        ></canvas>

        <span
          id="relay"
          aria-hidden="true"
        >合</span>

      </div>

    </section>
  `;

  const $=id=>root.getElementById(id);

  const cv=$("field"),
        paper=$("paper"),
        overlay=$("mi-overlay");

  const main=cv.getContext("2d"),
        pc=paper.getContext("2d"),
        oc=overlay.getContext("2d");

  const scratch=document.createElement("canvas"),
        sc=scratch.getContext("2d");

  let c=main;

  if(!main||!pc||!oc||!sc){

    $("meaning").textContent=tr(
      "Canvas is unavailable in this browser.",
      "このブラウザーではアニメーションを表示できません。"
    );

    $("playback").hidden=true;
    $("language").hidden=true;

    return()=>root.replaceChildren();
  }

  let W=340,H=440,DPR=1,focus=attention(0);

  /* Independent composited pigment layers. */

  function layer(key,draw){

    const a=focus[key];

    if(a>=.999){

      draw();
      return;
    }

    sc.clearRect(0,0,W,H);

    c=sc;

    try{
      draw();
    }finally{
      c=main;
    }

    main.save();

    main.globalAlpha=a;

    main.drawImage(scratch,0,0,W,H);

    main.restore();
  }

  const stamps=Object.fromEntries(

    ["white","indigo","gold","shu"].map(kind=>[

      kind,

      Array.from(
        {length:3},
        (_,i)=>makeWash(kind,i)
      )
    ])
  );

  const stars=Array.from({length:70},(_,i)=>({
    a:i*2.399963,
    u:random(i+400),
    v:.02+random(i+500)*.04
  }));

  const seeds=Array.from({length:144},(_,i)=>({
    a:i*2.399963,
    p:random(i+800),
    v:.035+random(i+900)*.05,
    size:.7+random(i+950),
    depth:random(i+980)
  }));

  /* Persistent golden Mi particles. */

  const MI_PARTICLES=Array.from({length:24},(_,i)=>({

    side:i%2,

    birth:
      58.7+
      Math.floor(i/2)*.35+
      random(i+1400)*.08,

    depart:
      65.8+
      Math.floor(i/2)*.36+
      random(i+1450)*.10,

    duration:1.8+random(i+1500)*.7,

    angle:i*2.399963+random(i+1600)*.18,

    radius:.85+random(i+1700)*1.15,

    bend:(random(i+1800)-.5)*.16,

    size:12+random(i+1900)*7
  }));

  /* 和紙 — WASHI */

  function drawPaper(){

    const w=Math.max(1,Math.ceil(W)),
          h=Math.max(1,Math.ceil(H));

    const temp=document.createElement("canvas");

    temp.width=w;
    temp.height=h;

    const p=temp.getContext("2d"),
          im=p.createImageData(w,h),
          d=im.data,
          rand=rng(271828);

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

        const j=(y*w+x)*4,
              n=grain+cloud+edge;

        d[j]=232+n;
        d[j+1]=215+n;
        d[j+2]=199+n;
        d[j+3]=255;
      }
    }

    p.putImageData(im,0,0);
    p.lineWidth=.45;

    for(let i=0;i<Math.floor(w*h/380);i++){

      const x=rand()*w,
            y=rand()*h;

      p.strokeStyle=rand()>.5
        ?"rgba(122,101,75,.10)"
        :"rgba(255,252,240,.22)";

      p.beginPath();

      p.moveTo(x,y);

      p.quadraticCurveTo(
        x+2,y-1,
        x+2+rand()*4,
        y+(rand()-.5)*2
      );

      p.stroke();
    }

    pc.clearRect(0,0,W,H);

    pc.drawImage(temp,0,0,W,H);
  }

  /* PIGMENT DRAWING PRIMITIVES */

  function wash(x,y,r,kind,opacity,variant=0){

    if(r<.1||opacity<=.001)return;

    c.globalAlpha=clamp(opacity);

    c.drawImage(
      stamps[kind][variant%3],
      x-r,y-r,r*2,r*2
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
      .45,0,TAU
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

  /* Background pigment visible immediately. */

  function drawBackground(X,Y,t){

    c.globalCompositeOperation="source-over";

    for(const s of stars){

      const u=((s.u-t*s.v)%1+1)%1;

      const r=
        Math.hypot(W,H)*.67*Math.pow(u,1.6);

      const x=X+r*Math.cos(s.a),
            y=Y+r*Math.sin(s.a);

      dot(
        x,y,
        .35+u*.85,
        "#80725d",
        Math.sin(u*Math.PI)*.20
      );
    }
  }

  /* =====================================================
     GOLDEN BRIDGE AND HEAVENLY PILLAR
     ===================================================== */

  function drawAxis(X,entrance,pillar=0){

    if(entrance<=.001)return;

    const top=44,
          bottom=H-44,
          length=(bottom-top)*entrance;

    c.save();

    c.lineCap="round";

    if(pillar>.001){

      const half=3+9*pillar;

      const g=c.createLinearGradient(
        X-half,0,X+half,0
      );

      g.addColorStop(0,"rgba(217,179,76,0)");

      g.addColorStop(
        .25,
        `rgba(217,179,76,${.17*pillar})`
      );

      g.addColorStop(
        .5,
        `rgba(255,241,181,${.92*pillar})`
      );

      g.addColorStop(
        .75,
        `rgba(217,179,76,${.17*pillar})`
      );

      g.addColorStop(1,"rgba(217,179,76,0)");

      c.fillStyle=g;

      c.fillRect(
        X-half,
        top,
        half*2,
        length
      );
    }

    c.strokeStyle="rgba(217,179,76,.48)";

    c.lineWidth=4+2*pillar;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X+.4,top+length);
    c.stroke();

    c.strokeStyle="#fff1b5";

    c.lineWidth=1.2+.6*pillar;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X,top+length);
    c.stroke();

    c.restore();

    wash(X,58,15,"gold",.35*entrance);

    dot(X,58,2.3,"#d9b34c",entrance);

    const earth=entrance;

    wash(X,H-58,15,"gold",.35*earth);

    dot(X,H-58,2.3,"#d9b34c",earth);

    glyph("天",X,23,23,"#94701f",entrance);

    if(language==="en"){

      glyph(
        "HEAVEN",X,39,9,
        "#94701f",entrance,SERIF
      );
    }

    glyph("地",X,H-20,23,"#94701f",earth);

    if(language==="en"){

      glyph(
        "EARTH",X,H-37,9,
        "#94701f",earth,SERIF
      );
    }
  }

  /* ORGANIC RADIATION */

  function ringPath(X,Y,r,variant){

    c.beginPath();

    for(let j=0;j<=96;j++){

      const a=j/96*TAU;

      const rr=r*(
        1+
        .007*Math.sin(a*7+variant)+
        .004*Math.cos(a*13-variant)
      );

      const x=X+rr*Math.cos(a),
            y=Y+rr*Math.sin(a);

      if(j===0)c.moveTo(x,y);
      else c.lineTo(x,y);
    }

    c.closePath();
  }

  function pearlRing(X,Y,R,u,k,opacity,t){

    const radius=R*(1.95+u*1.16);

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
      `rgba(217,179,76,${fade*1.7})`;

    c.lineWidth=1.2;

    c.stroke();

    c.restore();
  }

  function sphereRadius(R,growth){

    return R*(
      .15+(STYLE.sphereFinalRadius-.15)*growth
    );
  }

  /* GOLDEN NUCLEUS AND SEITO */

  function drawGoldenSphere(
    X,Y,R,growth,opacity,t,
    formation=1
  ){

    if(opacity<=.001||formation<=.001)return;

    const radius=
      sphereRadius(R,growth)*
      (.99+.01*Math.sin(t*.7))*
      formation;

    const transparency=
      1-.88*smooth(growth*2);

    wash(
      X,Y,radius*1.28,"gold",
      (.22+growth*.14)*opacity,1
    );

    wash(
      X,Y,radius,"gold",
      (.72*transparency+growth*.14)*opacity,0
    );

    if(growth>.001){

      c.save();

      ringPath(X,Y,radius,3);

      c.strokeStyle=
        `rgba(217,179,76,${.24*growth*opacity})`;

      c.lineWidth=3;

      c.stroke();

      c.strokeStyle=
        `rgba(167,124,34,${.36*growth*opacity})`;

      c.lineWidth=.9;

      c.stroke();

      c.restore();
    }

    wash(
      X,Y,
      Math.max(R*.2,radius*.65),
      "gold",
      .16*growth*opacity,2
    );
  }

  /* GOLDEN FRUITION */

  function drawFruit(X,Y,R,growth,opacity,t){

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

      const u=(t*p.v+p.p)%1;

      const a=p.a+u*.65+t*.02;

      const r=R*(.13+u*(2.4+growth*.65));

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
        "gold",f*.19,i%3
      );

      dot(
        x,y,
        p.size*(.7+u*.5),
        i%3===0?"#d9b34c":"#edc95d",
        f*.8
      );
    }
  }

  /* =====================================================
     CONTINUOUS MI FRUITION STREAMS

     The same particles travel into the actual
     receiving inscriptions in either language.

     Both Mi musubis subsequently return a seed
     to the central celestial axis.
     ===================================================== */

  function drawMiFruitionFeeds(X,Y,s){

    const rect=scene.getBoundingClientRect();

    const ow=Math.max(
      1,Math.round(scene.clientWidth*DPR)
    );

    const oh=Math.max(
      1,Math.round(scene.clientHeight*DPR)
    );

    if(overlay.width!==ow||overlay.height!==oh){

      overlay.width=ow;
      overlay.height=oh;
    }

    oc.setTransform(DPR,0,0,DPR,0,0);

    oc.clearRect(0,0,ow/DPR,oh/DPR);

    /* The united seed remains visible during expansion. */

    if(s>=75){

      const a=
        progress(s,75,75.35)*
        (1-progress(s,76.5,79.4));

      paintSeed(
        X,Y,
        8+3*progress(s,75,76.5),
        a
      );

      return;
    }

    if(s<58.7)return;

    const R=Math.min(W*.165,H*.145);

    const targets=[0,1].map(side=>{

      if(fieldOnly||s<65){

        return{
          x:X+(side?1:-1)*W*.19,
          y:H*.87
        };
      }

      const a=$("mi-"+side).getBoundingClientRect();

      return{
        x:a.left-rect.left+a.width/2,
        y:a.top-rect.top+a.height/2
      };
    });

    const received=[0,0],
          impact=[0,0];

    for(const p of MI_PARTICLES){

      if(s<p.birth)continue;

      const end=p.depart+p.duration;

      if(s>=end){

        received[p.side]++;

        impact[p.side]=Math.max(
          impact[p.side],
          1-progress(s,end,end+.45)
        );

        continue;
      }

      const q=progress(
        Math.min(s,p.depart),
        p.birth,p.depart
      );

      const angle=p.angle+q*.8;

      const x0=
        X+R*p.radius*q*Math.cos(angle);

      const y0=
        Y+R*p.radius*q*Math.sin(angle)*.86;

      const u=progress(s,p.depart,end),
            v=1-u,
            target=targets[p.side];

      const cx=
        lerp(x0,target.x,.55)+
        (p.side?1:-1)*W*(.08+p.bend);

      const cy=
        lerp(y0,target.y,.48)-H*.04;

      const x=
        v*v*x0+2*v*u*cx+u*u*target.x;

      const y=
        v*v*y0+2*v*u*cy+u*u*target.y;

      const age=s-p.birth;

      const born=progress(age,0,.28);

      const resolve=progress(age,.25,.85);

      const fade=
        born*(1-progress(s,end-.14,end));

      const size=
        p.size*(1+.08*Math.sin(u*TAU));

      oc.save();

      oc.globalAlpha=fade*(1-resolve);

      oc.fillStyle="#d9b34c";

      oc.beginPath();

      oc.arc(x,y,2.2,0,TAU);

      oc.fill();

      oc.restore();

      oc.save();

      oc.globalAlpha=.92*fade*resolve;

      oc.font=`${size}px ${BRUSH}`;

      oc.fillStyle="#a77c22";

      oc.textAlign="center";

      oc.textBaseline="middle";

      oc.fillText("実",x,y);

      oc.restore();
    }

    /* Receiving inscriptions deepen in celestial gold. */

    if(s>=65&&!fieldOnly){

      for(let side=0;side<2;side++){

        const el=$("mi-"+side),
              q=received[side]/12;

        el.style.color=`rgb(
          ${Math.round(lerp(177,167,q))},
          ${Math.round(lerp(151,124,q))},
          ${Math.round(lerp(100,34,q))}
        )`;

        el.style.textShadow=
          `0 0 ${impact[side]*8}px rgba(217,179,76,${impact[side]*.6})`;
      }
    }

    /* Both Mi musubis bring forth a seed. */

    if(s>=73&&s<75){

      const u=progress(s,73.25,74.85);

      for(const [side,target] of targets.entries()){

        const x=
          lerp(target.x,X,u)+
          (side?1:-1)*W*.09*Math.sin(Math.PI*u);

        const y=lerp(target.y,Y,u);

        const r=6+3*Math.sin(Math.PI*u);

        const a=
          progress(s,73,73.25)*
          (1-progress(s,74.85,75));

        paintSeed(x,y,r,a);
      }
    }
  }

  /* CELESTIAL SEED */

  function paintSeed(x,y,r,a){

    if(a<=.001)return;

    oc.save();

    oc.globalAlpha=a;

    const g=oc.createRadialGradient(
      x,y,0,
      x,y,r*3
    );

    g.addColorStop(0,"#fff9df");

    g.addColorStop(.25,"#fff1b5");

    g.addColorStop(.5,"rgba(217,179,76,.55)");

    g.addColorStop(1,"rgba(217,179,76,0)");

    oc.fillStyle=g;

    oc.fillRect(
      x-r*3,
      y-r*3,
      r*6,
      r*6
    );

    oc.beginPath();

    oc.ellipse(
      x,y,
      r,r*.75,
      0,0,TAU
    );

    oc.fillStyle="#fff1b5";

    oc.fill();

    oc.restore();
  }

  /* =====================================================
     THE LIVING THREEFOLD FIELD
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

    const pillar=trans?trans.pillar:axis;

    const aiPresence=trans?trans.aiPresence:third;

    const R=Math.min(W*.165,H*.145);

    const angle=t*.58;

    const tilt=
      1.13+.08*Math.sin(t*.05)-.14*pillar;

    const depth=lerp(520,420,harmony);

    const orbit=R*(1.6-.6*harmony);

    function project(a,r=orbit){

      const z=r*Math.sin(a)*Math.cos(tilt);

      const s=depth/(depth-z);

      return{
        x:X+r*Math.cos(a)*s,
        y:Y+r*Math.sin(a)*Math.sin(tilt)*s,
        z,s
      };
    }

    /* Seito's gentle expansion. */

    if(growth>.001){

      layer("nucleus",()=>{

        drawGoldenSphere(
          X,Y,R,growth,nucleus,
          motionTime(clock,"nucleus")
        );
      });
    }

    /* Concentric radiation. */

    if(harmony>.001){

      layer("rings",()=>{

        const rt=motionTime(clock,"rings");

        for(let k=0;k<3;k++){

          pearlRing(
            X,Y,
            R*(1+growth*.14),
            (rt*.045+k/3)%1,
            k,harmony,rt
          );
        }
      });
    }

    /* Permanent celestial axis. */

    layer("axis",()=>{

      drawAxis(X,axis,pillar);
    });

    /* Continuous orbital field. */

    layer("orbit",()=>{

      const phases=[
        Math.PI/6*third,
        Math.PI-Math.PI/6*third,
        Math.PI*1.5
      ];

      const colors=["white","indigo","shu"];

      /* Original watercolor trails. */

      for(let i=0;i<3;i++){

        const strength=i===2?third:1;

        if(strength<=.001)continue;

        const radius=i===2?orbit*third:orbit;

        for(let j=76;j>=1;j--){

          const u=j/76;

          const rr=
            radius+
            R*.91*Math.sin(u*Math.PI/2)*
            (i===2?third:1);

          const p=project(
            angle+phases[i]-
            u*Math.PI*(1-third/3)*STYLE.trails,
            rr
          );

          const size=
            R*(.035+.67*Math.pow(1-u,1.15));

          const f=
            Math.pow(1-u,.65)*
            STYLE.trails*join*strength;

          wash(
            p.x,p.y,size*1.3,
            colors[i],f*.125,j%3
          );

          if(j%2===0){

            wash(
              p.x,p.y,size*.65,
              colors[i],f*.045,(j+1)%3
            );
          }

          if(i!==2&&generativity>0){

            wash(
              p.x,p.y,size*.85,
              "gold",f*generativity*.032,j%3
            );
          }
        }
      }

      /* Independent Ki float until joining begins. */

      const pair=[0,1,2]

        .filter(
          i=>i!==2||aiPresence>.001
        )

        .map(i=>{

          const p=project(
            angle+phases[i],
            i===2?orbit*third:orbit
          );

          if(i===2){

            return{
              ...p,
              i,
              strength:aiPresence
            };
          }

          const fx=
            X+(i?1:-1)*R*1.2+
            Math.sin(t*.2+i)*8;

          const fy=
            Y+(i?-1:1)*R*.8+
            Math.cos(t*.2+i)*8;

          return{
            x:fx+(p.x-fx)*join,
            y:fy+(p.y-fy)*join,
            z:p.z*join,
            s:1+(p.s-1)*join,
            i,
            strength:1
          };
        })

        .sort((a,b)=>{

          if(third<.2&&a.i===2)return 1;

          if(third<.2&&b.i===2)return -1;

          return a.z-b.z;
        });

      for(const p of pair){

        const r=R*p.s,
              kind=colors[p.i],
              f=p.strength;

        wash(
          p.x,p.y,
          r*1.25,kind,.56*f,p.i
        );

        wash(
          p.x,p.y,r*.84,
          kind,.52*f,(p.i+1)%3
        );

        if(p.i!==2){

          wash(
            p.x,p.y,r*1.05,
            "gold",generativity*.12
          );
        }

        glyph(
          p.i===2?"合":"気",
          p.x,p.y+r*.04,r*.76,
          p.i===1?"#f7eee0":
          p.i===2?"#8f2e24":"#514a3f",
          f
        );
      }
    });

    /* Generative nucleus. */

    if(nucleus>.001){

      layer("nucleus",()=>{

        wash(
          X,Y,R*.72,"gold",
          (.38+growth*.12)*nucleus,1
        );

        wash(
          X,Y,R*2.15,"gold",
          generativity*.08*
          (.96+.04*Math.sin(t*.23)),2
        );

        wash(
          X,Y,R*.36,"gold",
          .76*nucleus*(1-growth*.5)
        );

        wash(
          X,Y,R*.19,"white",
          .62*nucleus*(1-growth*.65)
        );

        if(growth<=.001){

          drawGoldenSphere(
            X,Y,R,0,nucleus,t,
            trans?trans.nucleus:1
          );
        }
      });
    }

    if(generativity>.001){

      layer("fruit",()=>{

        drawFruit(
          X,Y,R,
          fruitGrowth,generativity,
          motionTime(clock,"fruit")
        );
      });
    }

    if(trans){

      layer("nucleus",()=>{

        wash(
          X,Y,R*1.15,"gold",
          trans.centerPulse*.45,2
        );

        wash(
          X,Y,R*.4,"white",
          trans.centerPulse*.65
        );

        wash(
          X,Y,R*.8,"gold",
          trans.releasePulse*.3,1
        );
      });
    }
  }

  /* =====================================================
     NARRATIVE CONTROLLER
     ===================================================== */

  const jp=$("jp"),
        heading=$("heading"),
        meaning=$("meaning"),
        relay=$("relay"),
        scene=$("scene"),
        pause=$("pause"),
        single=$("single"),
        pairBlock=$("pair"),
        annotation=$("annotation");

  let clock=reduced.matches?81:start;

  let previous=0,
      frame=0,
      lastDraw=0;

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
        (W-12)/Math.max(1,Array.from(text).length)
      )
    )}px`;
  }

  /* Quiet text reveals. */

  function reveal(el,age,brush=false){

    const p=
      reduced.matches
        ?1
        :progress(age,0,brush?1.1:.85);

    el.style.opacity=String(.45+.55*p);

    el.style.filter="none";

    el.style.transform="none";
  }

  function setText(el,value){

    if(el.textContent!==value){

      el.textContent=value;
    }
  }

  function showPair(s){

    single.hidden=true;

    pairBlock.hidden=false;

    reveal(pairBlock,s-65,true);
  }

  function showSingle(){

    single.hidden=false;

    pairBlock.hidden=true;
  }

  /* =====================================================
     INDEPENDENT BILINGUAL NARRATION

     Japanese mode preserves the kanji inscriptions
     and removes redundant English romanizations.
     ===================================================== */

  function updateText(s){

    const i=indexAt(CAPTIONS,s);

    const cap=CAPTIONS[i];

    const stage=STAGES[indexAt(STAGES,s)];

    setText(heading,stage.heading);

    setText(
      meaning,
      tr(cap.meaning,cap.ja)
    );

    heading.hidden=language==="ja";

    reveal(
      heading,
      stage.start===0?1:s-stage.start
    );

    reveal(
      meaning,
      cap.start===0?1:s-cap.start
    );

    setText(
      annotation,
      tr(
        cap.annotation||"",
        cap.annotationJa||""
      )
    );

    const end=
      CAPTIONS[i+1]?.start??CORE_DURATION;

    const axisAlpha=
      cap.axisLabels
        ?progress(s,18,19)*
         (1-progress(s,29,30))
        :0;

    $("pillar-label").style.opacity=
      String(axisAlpha);

    $("bridge-label").style.opacity=
      String(axisAlpha);

    annotation.style.opacity=
      cap.annotation
        ?String(
          progress(s,cap.start,cap.start+1)*
          (1-progress(s,end-1,end))
        )
        :"0";
  }

  function title(s){

    const stage=STAGES[indexAt(STAGES,s)];

    showSingle();

    if(jp.dataset.key!==stage.jp){

      jp.textContent=stage.jp;

      jp.dataset.key=stage.jp;
    }

    fitTitle(
      s>=10&&s<65
        ?"合気産び"
        :stage.jp
    );

    reveal(
      jp,
      stage.start===0?1:s-stage.start,
      true
    );
  }

  /* =====================================================
     REFINED MU TRANSFORMATION

     44–46:      Ki illumination
     46–47.5:    Enlarge 結
     47.5–49:    Hold 結
     49–51.5:    Transform 結 into 産
     51.5–53:    Hold celestial gold 産
     53–55:      Restore complete inscription
     55–58:      Resolution and generation
     ===================================================== */

  function transformTitle(trans,s){

    showSingle();

    if(jp.dataset.key!=="transform"){

      jp.innerHTML=
        '<span id="ai">合</span>'+
        '<span id="ki">気</span>'+
        '<span id="mu">'+
          '<span id="old">結</span>'+
          '<span id="new">産</span>'+
        '</span>'+
        '<span id="bi">び</span>';

      jp.dataset.key="transform";
    }

    reveal(jp,1,true);

    jp.style.opacity=String(focus.title);

    fitTitle("合気産び");

    const ai=$("ai"),
          mu=$("mu"),
          ki=$("ki");

    ai.style.width=trans.slot+"em";

    ai.style.opacity=trans.landing;

    ai.style.color="#8f2e24";

    ai.style.transform=
      reduced.matches
        ?"none"
        :`scale(${1+.16*pulse(s,39.1,41)})`;

    const accent=
      reduced.matches?0:trans.muFocus;

    const old=$("old"),
          next=$("new"),
          bi=$("bi");

    old.style.opacity=trans.oldOpacity;

    next.style.opacity=trans.newOpacity;

    const size=1+.60*accent;

    mu.style.width=size+"em";

    old.style.transform=
      next.style.transform=`scale(${size})`;

    old.style.color="var(--am-shu)";

    next.style.color=`rgb(
      ${Math.round(lerp(217,176,trans.finalGold))},
      ${Math.round(lerp(179,42,trans.finalGold))},
      ${Math.round(lerp(76,32,trans.finalGold))}
    )`;

    /* Adjacent characters become subordinate. */

    ai.style.opacity=
      trans.landing*(1-.72*accent);

    ki.style.opacity=
      bi.style.opacity=String(1-.72*accent);

    ki.style.color=`rgb(
      ${Math.round(lerp(176,160,trans.kiPulse))},
      ${Math.round(lerp(42,119,trans.kiPulse))},
      ${Math.round(lerp(32,46,trans.kiPulse))}
    )`;

    ki.style.textShadow=
      trans.kiPulse>.001

        ?`0 0 ${trans.kiPulse*9}px rgba(217,179,76,.55)`

        :"none";

    /* Ai travels into the manuscript inscription. */

    if(
      trans.relayOpacity>.001&&
      !fieldOnly
    ){

      const a=ai.getBoundingClientRect();

      const rect=scene.getBoundingClientRect();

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
        parseFloat(getComputedStyle(ai).fontSize),
        trans.relay
      )+"px";

      relay.style.opacity=trans.relayOpacity;

      relay.style.transform=
        `translate(${x}px,${y}px) translate(-50%,-50%)`;
    }
  }

  /* =====================================================
     MAIN RENDER FUNCTION
     ===================================================== */

  function draw(){

    if(disposed)return;

    const s=clock,
          t=motionTime(s,"orbit"),
          X=W/2,
          Y=H*.48;

    focus=attention(s);

    updateText(s);

    main.clearRect(0,0,W,H);

    layer("background",()=>{

      drawBackground(
        X,Y,
        motionTime(s,"background")
      );
    });

    relay.style.opacity=0;

    const exit=
      reduced.matches
        ?1
        :1-progress(s,82,84);

    cv.style.opacity=exit;

    overlay.style.opacity=exit;

    /* Independent Ki already float during the prologue. */

    if(s<18){

      drawLivingField({
        X,Y,t,

        join:progress(s,10.8,15.8),

        harmony:0,
        generativity:0,
        axis:0
      });

      title(s);

    /* Celestial axis, harmony and Mu transformation. */

    }else if(s<56){

      const trans=transformation(s);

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

      if(s<35){

        title(s);

      }else{

        transformTitle(trans,s);
      }

    /* Fruition, paired seeds and Seito. */

    }else{

      const growth=progress(s,76.2,79.4);

      const fruitGrowth=
        .75*progress(s,65.8,73)+
        .25*growth;

      drawLivingField({
        X,Y,t,

        join:1,
        harmony:1,
        generativity:progress(s,56,63.8),
        nucleus:1,
        axis:1,
        third:1,
        growth,
        fruitGrowth
      });

      if(s>=65&&s<75){

        showPair(s);

      }else{

        title(s);
      }
    }

    drawMiFruitionFeeds(X,Y,s);

    /* Accessible bilingual playback controls. */

    const label=
      paused
        ?tr("Resume animation","再生")
        :tr("Pause animation","一時停止");

    const icon=paused?icons.play:icons.pause;

    if(pause.dataset.icon!==icon){

      pause.innerHTML=icon;

      pause.dataset.icon=icon;
    }

    pause.setAttribute("aria-label",label);

    pause.title=label;

    const backLabel=tr(
      "Previous narrative event",
      "前の場面へ"
    );

    $("back").disabled=
      indexAt(CAPTIONS,s)===0;

    $("back").setAttribute(
      "aria-label",
      backLabel
    );

    $("back").title=backLabel;
  }

  /* RESPONSIVE CANVAS */

  function resize(){

    if(disposed)return;

    W=cv.clientWidth||host.clientWidth||340;

    H=cv.clientHeight||350;

    const d=DPR=Math.min(
      window.devicePixelRatio||1,2
    );

    for(const canvas of [cv,paper,scratch]){

      canvas.width=Math.round(W*d);

      canvas.height=Math.round(H*d);
    }

    main.setTransform(d,0,0,d,0,0);

    pc.setTransform(d,0,0,d,0,0);

    sc.setTransform(d,0,0,d,0,0);

    drawPaper();

    /* First frame appears immediately. */

    draw();
  }

  /* =====================================================
     CONTINUOUS VISIBILITY-AWARE PLAYBACK
     ===================================================== */

  function canAnimate(){

    return(
      !disposed&&
      !paused&&
      visible&&
      !document.hidden
    );
  }

  function stop(){

    if(frame)cancelAnimationFrame(frame);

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
          Math.max(0,(now-previous)/1000)
        )

        :0;

    previous=now;

    clock+=dt;

    if(clock>=CORE_DURATION){

      clock%=CORE_DURATION;
    }

    if(now-lastDraw>=30){

      draw();

      lastDraw=now;
    }

    schedule();
  }

  /* =====================================================
     BILINGUAL LANGUAGE CONTROLLER

     Changing language updates only the presentation.
     It does not restart or seek the animation.
     ===================================================== */

  function applyLanguage(){

    $("shell").lang=language;

    $("language").setAttribute(
      "aria-label",
      tr("Language","言語")
    );

    $("playback").setAttribute(
      "aria-label",
      tr("Playback controls","再生操作")
    );

    $("lang-en").setAttribute(
      "aria-pressed",
      String(language==="en")
    );

    $("lang-ja").setAttribute(
      "aria-pressed",
      String(language==="ja")
    );

    setText(
      $("pillar-label"),
      tr(
        "The Heavenly Pillar",
        "天之御柱"
      )
    );

    setText(
      $("bridge-label"),
      tr(
        "The Golden Bridge",
        "黄金の橋"
      )
    );

    cv.setAttribute(

      "aria-label",

      tr(

        "White and indigo ink enter relationship. The Golden Bridge and Heavenly Pillar appear together. Vermilion Ai emerges at the centre. The fruits of the two Mi musubis unite to form the seed of Seito.",

        "白と藍の気が結び合い、天之御柱と黄金の橋が現れる。中心に朱色の合が生まれ、二つの実りが一つとなって聖都の種となる。"
      )
    );

    for(let i=0;i<FRUITS.length;i++){

      $("fruit-en-"+i).hidden=
        language==="ja";

      setText(

        $("fruit-meaning-"+i),

        tr(
          FRUITS[i].meaning,
          FRUITS[i].ja
        )
      );
    }
  }

  function changeLanguage(next){

    if(language===next)return;

    language=next;

    try{

      localStorage.setItem(
        LANG_KEY,
        language
      );

    }catch{}

    applyLanguage();

    draw();
  }

  $("lang-en").onclick=()=>{

    changeLanguage("en");
  };

  $("lang-ja").onclick=()=>{

    changeLanguage("ja");
  };

  /* =====================================================
     PREVIOUS NARRATIVE EVENT

     Back seeks to the preceding explanatory event,
     rather than restarting the whole visualization.

     Existing play/pause state is retained.
     ===================================================== */

  $("back").onclick=()=>{

    const i=indexAt(CAPTIONS,clock);

    if(i===0)return;

    clock=CAPTIONS[i-1].start;

    previous=0;

    lastDraw=0;

    draw();

    updatePlayback();
  };

  pause.onclick=()=>{

    paused=!paused;

    draw();

    updatePlayback();
  };

  applyLanguage();

  /* REDUCED MOTION */

  const onMotion=()=>{

    if(reduced.matches){

      paused=true;

      clock=81;

      draw();
    }

    updatePlayback();
  };

  reduced.addEventListener?.(
    "change",
    onMotion
  );

  /* RESPONSIVE AND VISIBILITY MANAGEMENT */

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

      },{threshold:.01})

      :null;

  intersection?.observe(scene);

  const onVisibility=()=>updatePlayback();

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

  /* COMPONENT CLEANUP */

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
   INDEPENDENT SEITO-RYU WEB COMPONENT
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

      this.cleanup=mountVisualization(this);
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

      this.cleanup=mountVisualization(this);
    }
  }
}

if(!customElements.get("seito-ryu-musubi")){

  customElements.define(
    "seito-ryu-musubi",
    SeitoRyuMusubiElement
  );
}

/* END — V1.9.2 THE SEED OF THE HOLY CITY */