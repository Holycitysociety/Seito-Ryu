
/* SEITO-RYU MUSUBI V1.9.13 — KONSHI KINJI
   Approved typographic hierarchy.
   Restored fixed 360:520 folio.
   Neutral visual baseline.
   External editorial title and mon divider.
   Reader-directed narrative navigation.
   80-second bilingual choreography.
*/

const PAPER_URL=new URL("./konshi-paper.jpg",import.meta.url).href;
const MON_URL=new URL("../assets/seito-mon.png",import.meta.url).href;

const TAU=Math.PI*2;
const CORE_DURATION=84;
const OPENING_OFFSET=4;
const PLAY_DURATION=CORE_DURATION-OPENING_OFFSET;

const STYLE={
  speed:8,
  radiation:.13,
  trails:1,
  sphereFinalRadius:2.75
};

/* APPROVED TYPOGRAPHY
   All dimensions refer to the unscaled 360:520 folio.
*/

const TYPE=Object.freeze({
  japanese:33,
  english:26,
  subtitle:19,
  separation:12,
  fruitJapanese:30,
  fruitEnglish:18,
  fruitExplanation:13
});

const GOLD=Object.freeze({
  core:"#fff1b5",
  light:"#fff9df",
  halo:"#e4b442",
  edge:"#8a641b",
  text:"#f2d07f",
  rgb:[247,222,155]
});

const BRUSH='"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
const SERIF='"Bodoni 72",Baskerville,"Iowan Old Style","Times New Roman",serif';

const clamp=v=>Math.max(0,Math.min(1,v));

const smooth=v=>{
  const u=clamp(v);
  return u*u*(3-2*u);
};

const lerp=(a,b,t)=>a+(b-a)*t;

const random=i=>{
  const n=Math.sin(i*127.1+311.7)*43758.5453;
  return n-Math.floor(n);
};

const progress=(s,a,b)=>smooth((s-a)/(b-a));

const pulse=(s,a,b)=>
  Math.sin(Math.PI*clamp((s-a)/(b-a)));

const TIMELINE=Object.freeze([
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

export const STAGES=Object.freeze(
  TIMELINE.map(stage=>Object.freeze({
    ...stage,
    start:stage.start-OPENING_OFFSET
  }))
);

const CAPTIONS=[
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
    ja:"調和した気は、おのずと実を結ぶ。"
  },
  {
    start:65,
    meaning:"Fruition through cultivation and spontaneous generation.",
    ja:"培われる実りと、おのずと生まれる実り。"
  },
  {
    start:75,
    meaning:"Together, these fruits gave rise to the seed of the Holy City.",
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

  while(
    i+1<items.length&&
    s>=items[i+1].start
  )i++;

  return i;
}

function eventEnd(i){
  return CAPTIONS[i+1]?.start??CORE_DURATION;
}

/* CHOREOGRAPHY */

function transformation(s){
  const nucleus=progress(s,33,34.6);
  const harmony=progress(s,32.2,34.5);

  return{
    nucleus,
    axis:progress(s,18.8,25),
    pillar:progress(s,18.8,25),
    aiPresence:progress(s,30.8,32.2),
    relay:progress(s,36.6,39.6),
    landing:progress(s,39.1,40.5),
    slot:progress(s,36.6,39.6),

    relayOpacity:
      progress(s,35.7,36.6)*
      (1-progress(s,39.1,40.5)),

    muEnlargement:
      progress(s,46,47.5)*
      (1-progress(s,53,55)),

    oldOpacity:1-progress(s,49,50.2),
    newOpacity:progress(s,50,51.5),
    finalGold:progress(s,53,55),
    generativity:progress(s,56,63.8),
    harmony,
    third:harmony
  };
}

function motionTime(s){
  return STYLE.speed*s;
}

/* MANUSCRIPT STYLES */

const S=".am-shell:not(.am-field-only)";

const CSS=`
:host{
  display:block;
  width:100%;
  min-width:0;

  --am-paper:var(--paper,#e8d7c7);
  --am-ink:var(--ink,#171411);
  --am-shu:var(--shu,#b02a20);
  --am-muted:var(--muted,#6b645d);

  --am-gold-core:${GOLD.core};
  --am-gold-text:${GOLD.text};

  --am-brush:var(--brush,${BRUSH});
  --am-serif:${SERIF};

  --am-title-jp:${TYPE.japanese}px;
  --am-title-en:${TYPE.english}px;
  --am-subtitle:${TYPE.subtitle}px;

  --am-type-gap:${TYPE.separation}px;

  --am-fruit-jp:${TYPE.fruitJapanese}px;
  --am-fruit-en:${TYPE.fruitEnglish}px;
  --am-fruit-sub:${TYPE.fruitExplanation}px;
}

*,*::before,*::after{
  box-sizing:border-box
}

[hidden]{
  display:none!important
}

.am-shell{
  width:100%;
  min-width:0;
  overflow:hidden;
  background:transparent;
  color:var(--am-ink);
  font-family:var(--am-serif);
  text-align:center;
  line-height:1.45
}

/* EXTERNAL EDITORIAL HEADING */

#folio-head{
  display:grid;
  justify-items:center;
  gap:4px;
  width:100%;
  max-width:540px;
  margin:0 auto 20px;
  padding:0 16px
}

#mon-divider{
  display:block;
  width:24px;
  height:24px;
  object-fit:contain;
  margin:0 auto 17px
}

#folio-head .work-jp{
  font:400 clamp(27px,8vw,40px)/1.3 var(--am-brush);
  color:var(--am-ink);
  letter-spacing:.025em
}

#folio-head .work-en{
  font:500 clamp(21px,5.7vw,29px)/1.2 var(--am-serif);
  color:var(--am-ink)
}

#folio-head .work-sub{
  font:italic 16px/1.35 var(--am-serif);
  color:var(--am-ink);
  max-width:440px;
  text-wrap:balance
}

.am-shell[lang="ja"] #folio-head .work-sub{
  font-family:"Hiragino Mincho ProN","Yu Mincho",serif;
  font-style:normal
}

/* ANIMATED FIELD */

#scene,#field-wrap{
  position:relative;
  width:100%
}

#field-wrap{
  background:transparent;
  isolation:isolate
}

#field{
  position:relative;
  display:block;
  width:100%;
  height:clamp(220px,68vw,400px);
  background:transparent
}

#toolbar{
  position:relative;
  z-index:3;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:18px;
  padding:2px 0 5px
}

#language,#playback{
  display:flex;
  align-items:center;
  gap:4px
}

.am-control{
  display:grid;
  place-items:center;

  min-width:40px;
  min-height:44px;

  padding:0 6px;
  border:0;
  border-radius:0;

  background:transparent;
  color:var(--am-muted);

  font:600 12px/1 var(--am-serif);

  cursor:pointer;
  touch-action:manipulation
}

.am-control svg{
  width:16px;
  height:16px;
  fill:none;
  stroke:currentColor;
  stroke-width:1.8;
  stroke-linecap:round;
  stroke-linejoin:round
}

.am-control:hover:not(:disabled):not([aria-pressed="true"]){
  color:var(--am-shu)
}

.am-control:focus-visible{
  outline:2px solid var(--am-shu);
  outline-offset:2px
}

.am-control[aria-pressed="true"]{
  background:transparent;
  color:var(--am-shu);
  text-decoration:underline;
  text-underline-offset:4px
}

.am-control:disabled{
  opacity:.38;
  cursor:default
}

.am-shell[lang="ja"] #meaning,
.am-shell[lang="ja"] .fruit-meaning,
.am-shell[lang="ja"] #annotation,
.am-shell[lang="ja"] #pillar-label,
.am-shell[lang="ja"] #bridge-label{
  font-family:"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif;
  line-height:1.5
}

/* INTERNAL FIELD ANNOTATIONS */

#annotation{
  position:absolute;
  bottom:12px;
  left:12px;
  max-width:38%;
  z-index:1;

  pointer-events:none;

  color:var(--am-gold-text);
  -webkit-text-stroke:0;
  text-shadow:none;

  font:normal 600 clamp(12px,3.4vw,15px)/1.2 var(--am-serif);

  text-align:left;
  opacity:0
}

#pillar-label,#bridge-label{
  position:absolute;
  left:12px;
  max-width:40%;
  z-index:1;

  pointer-events:none;

  color:var(--am-gold-text);
  -webkit-text-stroke:0;
  text-shadow:none;

  font:normal 600 clamp(12px,3.4vw,15px)/1.2 var(--am-serif);

  text-align:left;
  opacity:0
}

#pillar-label{top:48px}
#bridge-label{bottom:12px}

/* GENERAL TEXT STRUCTURE */

#narration{
  display:grid;
  place-items:center;
  min-height:66px;
  padding:2px 12px 4px;
  background:transparent
}

#identity{
  display:grid;
  align-items:center;
  min-height:82px;
  padding:0 8px 2px;
  background:transparent
}

#single{
  display:grid;
  justify-items:center;
  gap:3px;
  min-width:0
}

#jp,.fruit-jp{
  font-family:var(--am-brush);
  font-size:clamp(30px,9vw,46px);
  line-height:1.3;
  white-space:nowrap;
  color:var(--am-shu);
  font-weight:400
}

#jp{
  min-height:1.3em;
  max-width:100%
}

#jp span{
  display:inline-block
}

#heading,.fruit-en{
  font-family:var(--am-serif);
  font-size:21px;
  line-height:1.25;
  letter-spacing:.025em;
  color:var(--am-ink);
  max-width:100%;
  overflow-wrap:anywhere
}

#meaning,.fruit-meaning{
  margin:0;
  color:var(--am-muted);
  font-family:var(--am-serif);
  font-style:normal;
  font-size:17px;
  line-height:1.4
}

#meaning{
  color:#292722;
  font-weight:500;
  font-size:clamp(16px,4.5vw,19px);
  line-height:1.3;
  max-width:600px
}

/* TRANSFORMING CHARACTERS */

#ai{
  text-align:center;
  overflow:visible
}

#mu{
  position:relative;
  width:1em;
  height:1.3em;
  vertical-align:bottom;
  transform-origin:center
}

#jp #mu span{
  position:absolute;
  inset:0;
  display:grid;
  place-items:center;
  transform-origin:center
}

#mi-overlay{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
  z-index:2
}

.fruit-mi{
  display:inline-block;
  transform-origin:center
}

#relay{
  position:absolute;
  top:0;
  left:0;
  opacity:0;
  pointer-events:none;
  z-index:2;
  color:#8d2c24;
  font-family:var(--am-brush)
}

/* PAIRED FRUITION TITLES */

#pair{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
  width:100%;
  max-width:520px;
  margin:auto
}

.fruit{
  display:grid;
  justify-items:center;
  align-content:start;
  gap:3px;
  min-width:0;
  padding:3px 2px
}

.fruit+.fruit{
  border-left:1px solid #b8a68e66
}

.fruit-jp{
  color:var(--am-gold-text);
  -webkit-text-stroke:0;
  text-shadow:none;
  font-size:clamp(27px,8vw,40px)
}

.fruit-en{
  font-size:20px
}

.fruit-meaning{
  font-size:16px
}

.am-field-only #field{
  height:clamp(250px,82vw,390px)
}

@media(max-width:390px){
  #field{
    height:clamp(210px,65vw,260px)
  }

  #identity{
    min-height:78px
  }

  #narration{
    min-height:66px
  }

  #heading{
    font-size:19px
  }

  .fruit-en{
    font-size:18px
  }

  .fruit-meaning{
    font-size:15px
  }
}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    transition:none!important
  }
}

/* RESTORED FIXED PROPORTIONAL ARTWORK
   360 x 520
   9:13 aspect ratio

   Vertical allocation:
   Top inset:      12px
   Animated field:258px
   Identity:      104px
   Narration:      86px
   Toolbar:        48px
   Bottom inset:   12px
   Total:         520px
*/

${S}{
  padding-top:0
}

${S} #art-mount{
  position:relative;
  width:100%;
  max-width:540px;
  margin:0 auto;
  aspect-ratio:360/520
}

@supports not (aspect-ratio:1/1){
  ${S} #art-mount::before{
    content:"";
    display:block;
    padding-top:144.444444%
  }
}

${S} #folio{
  position:absolute;
  left:0;
  top:0;

  width:360px;
  height:520px;

  padding-top:12px;
  padding-bottom:12px;

  transform-origin:top left;
  transform:scale(var(--art-scale,1));

  background:#20364d url(${PAPER_URL}) center/100% 100%;

  box-shadow:
    inset 0 0 0 1px #bca271,
    0 3px 9px #273b4b24;

  overflow:hidden;
  color:#f3e5bd;

  hyphens:none;
  -webkit-hyphens:none;
  word-break:normal;
  overflow-wrap:normal
}

${S} #folio::after{
  content:"";
  position:absolute;
  inset:9px;

  border:1px solid #ba9c5d85;

  pointer-events:none;
  z-index:4
}

${S} #scene{
  position:relative;
  left:auto;
  top:auto;
  transform:none;

  width:360px;
  height:448px;

  transform-origin:top left;

  background:transparent;
  box-shadow:none;
  overflow:visible
}

${S} #scene::after{
  display:none
}

/* Preserve original animated field dimensions. */

${S} #field{
  height:258px
}

/* Preserve existing internal annotation sizes. */

${S} #pillar-label,
${S} #bridge-label{
  top:34px;
  bottom:auto;
  max-width:112px;

  font-weight:600;
  font-size:10px;
  line-height:1.2;

  letter-spacing:.035em;

  color:#f4d384;

  text-transform:uppercase;
  text-wrap:balance;
  overflow-wrap:normal;
  word-break:normal
}

${S} #pillar-label{
  left:15px;
  right:auto;
  text-align:left
}

${S} #bridge-label{
  right:15px;
  left:auto;
  text-align:right
}

${S} #annotation{
  top:28px;
  bottom:auto;
  left:18px;

  max-width:34%;

  font-size:12px;
  font-weight:600;

  text-transform:uppercase;
  color:#f4d384
}

/* APPROVED PRINCIPAL TYPOGRAPHY */

${S} #identity{
  display:grid;
  align-items:end;

  height:104px;
  min-height:0;

  padding:4px 14px 0;

  overflow:visible
}

${S} #single{
  display:grid;
  justify-items:center;

  gap:var(--am-type-gap);
  min-width:0
}

/* Japanese title: 33px */

${S} #jp{
  font-size:var(--am-title-jp);

  min-height:1.05em;
  line-height:1.05;

  color:#f8d486;
  letter-spacing:.02em
}

/* English title: 26px */

${S} #heading{
  font-size:var(--am-title-en);
  line-height:1.12;

  letter-spacing:.025em;
  font-variant-caps:small-caps;

  overflow-wrap:normal;
  word-break:normal;
  text-wrap:balance;

  color:#f8d890
}

/* PAIRED FRUITION TYPOGRAPHY */

${S} #pair{
  align-self:end;

  gap:8px;
  padding:0 15px;

  margin:0 auto
}

${S} .fruit{
  align-content:start;
  gap:var(--am-type-gap);
  padding:0 2px
}

${S} .fruit+.fruit{
  border-color:#9c874e55
}

/* Paired Japanese titles: 30px */

${S} .fruit-jp{
  font-size:var(--am-fruit-jp);
  line-height:1.1
}

/* Paired English titles: 18px */

${S} .fruit-en{
  font-size:var(--am-fruit-en);
  line-height:1.15;

  font-variant-caps:small-caps;

  overflow-wrap:normal;
  word-break:normal;
  white-space:nowrap;

  color:#f8d890
}

/* Paired explanations: 13px */

${S} .fruit-meaning{
  font-size:var(--am-fruit-sub);
  line-height:1.2;

  color:#faf1df;

  hyphens:none;
  overflow-wrap:normal;
  word-break:normal
}

/* Main explanatory subtitle: 19px
   12px separation from the identity block.
   Fixed reserved space for multiline narration.
*/

${S} #narration{
  display:grid;
  justify-items:center;
  align-items:start;

  height:86px;
  min-height:0;

  padding:var(--am-type-gap) 20px 0
}

${S} #meaning{
  font-size:var(--am-subtitle);
  font-weight:500;

  line-height:1.18;

  color:#faf1df;

  text-wrap:balance;

  overflow-wrap:normal;
  word-break:normal;

  hyphens:none;
  -webkit-hyphens:none;

  width:100%;
  max-width:320px
}

${S}[lang="ja"] #meaning{
  line-height:1.25
}

${S}[lang="ja"] .fruit-meaning{
  line-height:1.25
}

/* PLAYBACK TOOLBAR */

${S} #toolbar{
  height:48px;

  padding:0 10px;

  gap:12px;

  justify-content:center;
  align-items:center
}

${S} .am-control{
  min-height:44px;
  min-width:44px;

  font-size:13px;
  padding:0 6px;

  color:#eed8a8
}

${S} .am-control[aria-pressed="true"]{
  color:#fad887
}

${S} .am-control svg{
  width:19px;
  height:19px
}

/* PRESERVE EXISTING CHARACTER COLOR TREATMENT */

${S} #ai{
  color:#f78a74!important
}

${S} #old,
${S} #ki,
${S} #bi,
${S} #new{
  color:#f8d486!important
}

/* NEUTRAL VISUAL BASELINE */

#jp,#jp span,
#heading,#meaning,
#annotation,#pillar-label,#bridge-label,
#relay,.fruit-jp,.fruit-en,
.fruit-meaning,.fruit-mi{
  text-shadow:none!important;
  filter:none!important
}
`;

/* PROCEDURAL PIGMENT */

function rng(seed){
  let v=seed>>>0;

  return()=>{
    v=(
      Math.imul(v,1664525)+1013904223
    )>>>0;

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
    (
      {white:1,indigo:2,gold:3,shu:4}[kind]||0
    )*997
  );

  const base=
    kind==="indigo"?[65,114,165]:
    kind==="gold"?GOLD.rgb:
    kind==="shu"?[185,49,40]:
    [253,248.5,234];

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

      const stain=
        kind==="white"
          ?smooth((r-.47)/.37)*.41
          :0;

      const idx=(y*n+x)*4;

      for(let k=0;k<3;k++){

        const channel=kind==="gold"
          ?lerp(
            [228,180.5,66][k],
            base[k],
            1-smooth((r-.18)/.76)
          )
          :lerp(
            base[k],
            [139,126,107][k],
            stain
          );

        d[idx+k]=channel+(grain-.5)*12;
      }

      d[idx+3]=Math.round(alpha*255);
    }
  }

  ctx.putImageData(img,0,0);

  return canvas;
}

/* WEB COMPONENT INITIALIZATION */

function mountVisualization(host){

  const root=
    host.shadowRoot||
    host.attachShadow({mode:"open"});

  const fieldOnly=
    host.getAttribute("mode")==="field";

  const fullViewportStart=
    host.getAttribute("viewport-start")==="full";

  const controls=
    host.getAttribute("controls")!=="false"&&
    !fieldOnly;

  const reduced=
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

  const initial=host.hasAttribute("start")
    ?Number(host.getAttribute("start"))
    :(fieldOnly?77:0);

  const start=Number.isFinite(initial)

    ?OPENING_OFFSET+Math.max(
      0,
      Math.min(PLAY_DURATION-.01,initial)
    )

    :OPENING_OFFSET;

  const LANG_KEY=
    "seito-ryu-musubi-language";

  let language="en";

  try{
    if(localStorage.getItem(LANG_KEY)==="ja"){
      language="ja";
    }
  }catch{}

  const tr=(en,ja)=>
    language==="ja"?ja:en;

  const icons={

    back:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>',

    next:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',

    pause:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14m6-14v14"/></svg>',

    play:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>'

  };

  root.innerHTML=`
    <style>${CSS}</style>

    <section id="shell" lang="${language}"
      class="am-shell${fieldOnly?" am-field-only":""}">

      <header id="folio-head"
        ${fieldOnly?"hidden":""}>

        <img id="mon-divider"
          alt=""
          src="${MON_URL}">

        <div class="work-jp" lang="ja">
          合気産びの武
        </div>

        <div class="work-en">
          Aiki Musubi no Bu
        </div>

        <div class="work-sub">
          The Generative Birth of Seito-ryū
        </div>

      </header>

      <div id="art-mount">

        <div id="folio">

          <div id="scene">

            <div id="field-wrap">

              <canvas id="field" role="img"
                aria-label="White and indigo ink enter relationship. The Golden Bridge and Heavenly Pillar appear together. Vermilion Ai emerges at its centre. The fruits of the two Mi musubis unite to form the seed of Seito.">
              </canvas>

              <div id="annotation"
                aria-hidden="true">
              </div>

              <div id="pillar-label"
                aria-hidden="true">
                The Heavenly Pillar
              </div>

              <div id="bridge-label"
                aria-hidden="true">
                The Golden Bridge
              </div>

            </div>

            <div id="identity"
              ${fieldOnly?"hidden":""}>

              <div id="single">

                <div id="jp" lang="ja">気</div>

                <div id="heading">
                  Ki — Energy
                </div>

              </div>

              <div id="pair" hidden>

                ${FRUITS.map((f,i)=>`

                  <div class="fruit">

                    <div class="fruit-jp" lang="ja"><span id="mi-${i}" class="fruit-mi">実</span>${f.jp.slice(1)}</div>

                    <div id="fruit-en-${i}"
                      class="fruit-en">
                      ${f.en}
                    </div>

                    <p id="fruit-meaning-${i}"
                      class="fruit-meaning">
                      ${f.meaning}
                    </p>

                  </div>

                `).join("")}

              </div>

            </div>

            <div id="narration"
              ${fieldOnly?"hidden":""}>

              <p id="meaning">
                Created potential energy.
              </p>

            </div>

            <canvas id="mi-overlay"
              aria-hidden="true">
            </canvas>

            <span id="relay"
              aria-hidden="true">合</span>

          </div>

          <div id="toolbar"
            ${fieldOnly?"hidden":""}>

            <div id="language" role="group"
              ${fieldOnly?"hidden":""}>

              <button id="lang-en"
                class="am-control"
                type="button"
                lang="en"
                aria-label="English">
                EN
              </button>

              <button id="lang-ja"
                class="am-control"
                type="button"
                lang="ja"
                aria-label="日本語">
                日本語
              </button>

            </div>

            <div id="playback" role="group"
              ${controls?"":"hidden"}>

              <button id="back"
                class="am-control"
                type="button">
                ${icons.back}
              </button>

              <button id="pause"
                class="am-control"
                type="button">
                ${icons.pause}
              </button>

              <button id="next"
                class="am-control"
                type="button">
                ${icons.next}
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  `;

  const $=id=>root.getElementById(id);

  const cv=$("field");
  const overlay=$("mi-overlay");

  const main=cv.getContext("2d");
  const oc=overlay.getContext("2d");

  const c=main;

  if(!main||!oc){

    $("meaning").textContent=tr(
      "Canvas is unavailable in this browser.",
      "このブラウザーではアニメーションを表示できません。"
    );

    $("playback").hidden=true;
    $("language").hidden=true;

    return()=>root.replaceChildren();
  }

  let W=340,H=440,DPR=1;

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

  const MI_PARTICLES=Array.from(
    {length:24},
    (_,i)=>({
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

      angle:
        i*2.399963+
        random(i+1600)*.18,

      radius:.85+random(i+1700)*1.15,

      bend:(random(i+1800)-.5)*.16,

      size:12+random(i+1900)*7
    })
  );

  /* DRAWING PRIMITIVES */

  function wash(
    x,y,r,kind,opacity,variant=0
  ){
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

  /* INTRINSIC GOLD PIGMENT */

  const radiantSprite=
    document.createElement("canvas");

  radiantSprite.width=
    radiantSprite.height=64;

  {
    const ctx=
      radiantSprite.getContext("2d");

    const g=ctx.createRadialGradient(
      32,32,0,32,32,32
    );

    g.addColorStop(0,GOLD.light);
    g.addColorStop(.28,GOLD.core);
    g.addColorStop(
      .54,"rgba(228,180.5,66,.65)"
    );
    g.addColorStop(
      1,"rgba(228,180.5,66,0)"
    );

    ctx.fillStyle=g;
    ctx.fillRect(0,0,64,64);
  }

  function radiantDot(
    x,y,r,opacity,ctx=c
  ){
    if(opacity<=.001||r<=.001)return;

    ctx.save();

    ctx.globalAlpha=clamp(opacity);

    ctx.drawImage(
      radiantSprite,
      x-r*3,y-r*3,r*6,r*6
    );

    ctx.restore();
  }

  /* NEUTRAL BASELINE GLYPHS */

  function glyph(
    value,x,y,size,color,
    opacity=1,font=BRUSH
  ){
    if(opacity<=.001)return;

    c.save();

    c.globalAlpha=clamp(opacity);

    c.textAlign="center";
    c.textBaseline="middle";

    c.font=`${size}px ${font}`;

    c.shadowBlur=0;
    c.shadowColor="transparent";

    c.fillStyle=color;
    c.fillText(value,x,y);

    c.restore();
  }

  function drawBackground(X,Y,t){

    c.globalCompositeOperation="source-over";

    for(const s of stars){

      const u=((s.u-t*s.v)%1+1)%1;

      const r=
        Math.hypot(W,H)*.67*
        Math.pow(u,1.6);

      dot(
        X+r*Math.cos(s.a),
        Y+r*Math.sin(s.a),
        .35+u*.85,
        "#80725d",
        Math.sin(u*Math.PI)*.20
      );
    }
  }

  /* GOLDEN BRIDGE AND HEAVENLY PILLAR */

  function drawAxis(
    X,entrance,pillar=0
  ){
    if(entrance<=.001)return;

    const top=46;
    const bottom=H-46;
    const length=(bottom-top)*entrance;

    c.save();
    c.lineCap="butt";

    if(pillar>.001){

      const half=3+9*pillar;

      const g=c.createLinearGradient(
        X-half,0,X+half,0
      );

      g.addColorStop(
        0,
        "rgba(228,180.5,66,0)"
      );

      g.addColorStop(
        .25,
        `rgba(228,180.5,66,${.17*pillar})`
      );

      g.addColorStop(
        .5,
        `rgba(255,241,181,${.92*pillar})`
      );

      g.addColorStop(
        .75,
        `rgba(228,180.5,66,${.17*pillar})`
      );

      g.addColorStop(
        1,
        "rgba(228,180.5,66,0)"
      );

      c.fillStyle=g;

      c.fillRect(
        X-half,top,half*2,length
      );
    }

    c.strokeStyle="rgba(228,180.5,66,.48)";
    c.lineWidth=4+2*pillar;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X,top+length);
    c.stroke();

    c.strokeStyle="#fff1b5";
    c.lineWidth=1.2+.6*pillar;

    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X,top+length);
    c.stroke();

    c.restore();

    wash(
      X,46,15,"gold",.35*entrance
    );

    radiantDot(
      X,46,2.3,entrance
    );

    wash(
      X,H-46,15,"gold",.35*entrance
    );

    radiantDot(
      X,H-46,2.3,entrance
    );
  }

  function drawAxisLettering(X,entrance){

    if(entrance<=.001)return;

    glyph(
      "天",X,16,21,
      GOLD.text,entrance,BRUSH
    );

    if(language==="en"){
      glyph(
        "HEAVEN",X,30,10,
        GOLD.text,entrance,SERIF
      );
    }

    glyph(
      "地",X,H-13,21,
      GOLD.text,entrance,BRUSH
    );

    if(language==="en"){
      glyph(
        "EARTH",X,H-28,10,
        GOLD.text,entrance,SERIF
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
      `rgba(255,241,181,${fade*1.7})`;

    c.lineWidth=1.2;
    c.stroke();

    c.restore();
  }

  function sphereRadius(R,growth){

    return R*(
      .15+
      (STYLE.sphereFinalRadius-.15)*
      growth
    );
  }

  function drawGoldenSphere(
    X,Y,R,growth,opacity,t,formation=1
  ){
    if(opacity<=.001||formation<=.001)return;

    const radius=
      sphereRadius(R,growth)*
      (.99+.01*Math.sin(t*.7))*
      formation;

    const transparency=
      1-.88*smooth(growth*2);

    wash(
      X,Y,radius*1.28,
      "gold",
      (.22+growth*.14)*opacity,
      1
    );

    wash(
      X,Y,radius,
      "gold",
      (.72*transparency+growth*.14)*opacity,
      0
    );

    if(growth>.001){

      c.save();

      ringPath(X,Y,radius,3);

      c.strokeStyle=
        `rgba(228,180.5,66,${.24*growth*opacity})`;

      c.lineWidth=3;
      c.stroke();

      c.strokeStyle=
        `rgba(255,241,181,${.55*growth*opacity})`;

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

  /* GOLDEN FRUITION */

  function drawFruit(
    X,Y,R,growth,opacity,t
  ){
    if(opacity<=.001)return;

    for(let i=0;i<seeds.length;i++){

      const p=seeds[i];

      const extra=i<46

        ?1

        :smooth(
          growth*2-
          (i-46)/(seeds.length-46)
        );

      const u=(t*p.v+p.p)%1;

      const a=p.a+u*.65+t*.02;

      const r=
        R*(.13+u*(2.4+growth*.65));

      const x=X+r*Math.cos(a);

      const y=
        Y+r*Math.sin(a)*
        (.88+p.depth*.12);

      const f=
        Math.pow(Math.sin(u*Math.PI),.8)*
        opacity*
        extra;

      wash(
        x,y,
        3+p.size*1.6,
        "gold",
        f*.23,
        i%3
      );

      radiantDot(
        x,y,
        p.size*(.775+u*.525),
        f*.84
      );
    }
  }

  /* MI FRUITION STREAMS */

  function drawMiFruitionFeeds(X,Y,s){

    const rect=
      scene.getBoundingClientRect();

    const ow=Math.max(
      1,
      Math.round(scene.clientWidth*DPR)
    );

    const oh=Math.max(
      1,
      Math.round(scene.clientHeight*DPR)
    );

    if(
      overlay.width!==ow||
      overlay.height!==oh
    ){
      overlay.width=ow;
      overlay.height=oh;
    }

    oc.setTransform(DPR,0,0,DPR,0,0);

    oc.clearRect(
      0,0,ow/DPR,oh/DPR
    );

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

    const R=Math.min(
      W*.165,H*.174
    );

    const targets=[0,1].map(side=>{

      if(fieldOnly||s<65){

        return{
          x:X+(side?1:-1)*W*.19,
          y:H*.87
        };
      }

      const a=$("mi-"+side)
        .getBoundingClientRect();

      return{
        x:
          (a.left-rect.left+a.width/2)/
          artScale,

        y:
          (a.top-rect.top+a.height/2)/
          artScale
      };
    });

    for(const p of MI_PARTICLES){

      if(s<p.birth)continue;

      const end=p.depart+p.duration;

      if(s>=end)continue;

      const q=progress(
        Math.min(s,p.depart),
        p.birth,
        p.depart
      );

      const angle=p.angle+q*.8;

      const x0=
        X+
        R*p.radius*q*Math.cos(angle);

      const y0=
        Y+
        R*p.radius*q*Math.sin(angle)*.86;

      const u=progress(s,p.depart,end);
      const v=1-u;

      const target=targets[p.side];

      const cx=
        lerp(x0,target.x,.55)+
        (p.side?1:-1)*W*(.08+p.bend);

      const cy=
        lerp(y0,target.y,.48)-H*.04;

      const x=
        v*v*x0+
        2*v*u*cx+
        u*u*target.x;

      const y=
        v*v*y0+
        2*v*u*cy+
        u*u*target.y;

      const age=s-p.birth;

      const born=progress(age,0,.28);
      const resolve=progress(age,.25,.85);

      const fade=
        born*
        (1-progress(s,end-.14,end));

      const size=
        p.size*(1+.08*Math.sin(u*TAU));

      radiantDot(
        x,y,2.2,
        fade*(1-resolve),
        oc
      );

      oc.save();

      oc.globalAlpha=.92*fade*resolve;
      oc.font=`${size}px ${BRUSH}`;

      oc.fillStyle=GOLD.text;

      oc.shadowBlur=0;
      oc.shadowColor="transparent";

      oc.textAlign="center";
      oc.textBaseline="middle";

      oc.fillText("実",x,y);

      oc.restore();
    }

    /* TWO SEEDS RETURN TO THE AXIS */

    if(s>=73&&s<75){

      const u=
        progress(s,73.25,74.85);

      for(const [side,target] of targets.entries()){

        const x=
          lerp(target.x,X,u)+
          (side?1:-1)*
          W*.09*Math.sin(Math.PI*u);

        const y=lerp(target.y,Y,u);

        const r=
          6+3*Math.sin(Math.PI*u);

        const a=
          progress(s,73,73.25)*
          (1-progress(s,74.85,75));

        paintSeed(x,y,r,a);
      }
    }
  }

  function paintSeed(x,y,r,a){

    if(a<=.001)return;

    oc.save();
    oc.globalAlpha=a;

    const g=oc.createRadialGradient(
      x,y,0,x,y,r*3
    );

    g.addColorStop(0,"#fff9df");
    g.addColorStop(.25,"#fff1b5");

    g.addColorStop(
      .5,
      "rgba(228,180.5,66,.55)"
    );

    g.addColorStop(
      1,
      "rgba(228,180.5,66,0)"
    );

    oc.fillStyle=g;

    oc.fillRect(
      x-r*3,y-r*3,r*6,r*6
    );

    oc.beginPath();

    oc.ellipse(
      x,y,r,r*.75,0,0,TAU
    );

    oc.fillStyle="#fff1b5";
    oc.fill();

    oc.restore();
  }

  /* THE LIVING THREEFOLD FIELD */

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

    const pillar=
      trans?trans.pillar:axis;

    const aiPresence=
      trans?trans.aiPresence:third;

    const R=Math.min(
      W*.165,H*.174
    );

    const angle=t*.58;

    const tilt=
      1.13+
      .08*Math.sin(t*.05)-
      .14*pillar;

    const depth=
      lerp(520,420,harmony);

    const orbit=
      R*(1.6-.6*harmony);

    function project(a,r=orbit){

      const z=
        r*Math.sin(a)*Math.cos(tilt);

      const s=depth/(depth-z);

      return{
        x:X+r*Math.cos(a)*s,

        y:
          Y+
          r*Math.sin(a)*
          Math.sin(tilt)*s,

        z,s
      };
    }

    if(growth>.001){

      drawGoldenSphere(
        X,Y,R,
        growth,
        nucleus,
        motionTime(clock)
      );
    }

    if(harmony>.001){

      const rt=motionTime(clock);

      for(let k=0;k<3;k++){

        pearlRing(
          X,Y,
          R*(1+growth*.14),
          (rt*.045+k/3)%1,
          k,harmony,rt
        );
      }
    }

    drawAxis(X,axis,pillar);

    const phases=[
      Math.PI/6*third,
      Math.PI-Math.PI/6*third,
      Math.PI*1.5
    ];

    const colors=[
      "white",
      "indigo",
      "shu"
    ];

    /* WATERCOLOR GHOST TRAILS */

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

        const size=R*(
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
          f*.135,
          j%3
        );

        if(j%2===0){

          wash(
            p.x,p.y,
            size*.65,
            colors[i],
            f*.05,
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
          X+
          (i?1:-1)*R*1.2+
          Math.sin(t*.2+i)*8;

        const fy=
          Y+
          (i?-1:1)*R*.8+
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

    /* NEUTRAL ORBITAL PIGMENTS */

    for(const p of pair){

      const r=R*p.s;
      const kind=colors[p.i];
      const f=p.strength;

      wash(
        p.x,p.y,
        r*1.25,
        kind,
        .66*f,
        p.i
      );

      wash(
        p.x,p.y,
        r*.84,
        kind,
        .61*f,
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
          ?"#fbf4e6"
          :p.i===2
            ?"#ffe6cc"
            :"#1c3249",

        f,
        BRUSH
      );
    }

    /* INTRINSIC GOLDEN NUCLEUS */

    if(nucleus>.001){

      wash(
        X,Y,R*.72,
        "gold",
        (.38+growth*.12)*nucleus,
        1
      );

      wash(
        X,Y,R*2.15,
        "gold",
        generativity*.08*
        (.96+.04*Math.sin(t*.23)),
        2
      );

      wash(
        X,Y,R*.36,
        "gold",
        .76*nucleus*(1-growth*.5)
      );

      wash(
        X,Y,R*.19,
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
        motionTime(clock)
      );
    }

    drawAxisLettering(X,axis);
  }

  /* NARRATIVE CONTROLLER */

  const jp=$("jp");
  const heading=$("heading");
  const meaning=$("meaning");
  const relay=$("relay");
  const scene=$("scene");

  const back=$("back");
  const pause=$("pause");
  const next=$("next");

  const single=$("single");
  const pairBlock=$("pair");
  const annotation=$("annotation");

  let artScale=1;

  let clock=
    reduced.matches?81:start;

  let previous=0;
  let frame=0;
  let lastDraw=0;

  let paused=
    reduced.matches||
    host.getAttribute("autoplay")==="false";

  /*
    null = continuous narrative
    integer = repeating narrative event
  */

  let manualEvent=null;

  let visible=
    !fullViewportStart&&
    typeof IntersectionObserver==="undefined";

  let viewportStarted=false;
  let visibilityFrame=0;
  let disposed=false;

  /* APPROVED FIXED TITLE SIZING
     Full folio titles remain at 33px.
     Intentional kanji enlargements are retained.
  */

  function fitTitle(text){

    if(!fieldOnly){

      jp.style.fontSize=
        TYPE.japanese+"px";

      return;
    }

    jp.style.fontSize=`${Math.min(
      46,

      Math.max(19,W*.12),

      Math.max(
        19,
        (W-12)/Math.max(
          1,
          Array.from(text).length
        )
      )
    )}px`;
  }

  /* Ordinary entrance transitions.
     No additional illumination.
  */

  function reveal(el,age,brush=false){

    const p=reduced.matches

      ?1

      :progress(
        age,0,brush?1.1:.85
      );

    el.style.opacity=
      String(.45+.55*p);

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

    reveal(
      pairBlock,s-65,true
    );
  }

  function showSingle(){

    single.hidden=false;
    pairBlock.hidden=true;
  }

  function updateText(s){

    const i=indexAt(CAPTIONS,s);
    const cap=CAPTIONS[i];

    const stage=
      TIMELINE[indexAt(TIMELINE,s)];

    setText(
      heading,stage.heading
    );

    setText(
      meaning,tr(cap.meaning,cap.ja)
    );

    heading.hidden=
      language==="ja";

    reveal(

      heading,

      stage.start===OPENING_OFFSET
        ?1
        :s-stage.start
    );

    reveal(

      meaning,

      cap.start===OPENING_OFFSET
        ?1
        :s-cap.start
    );

    const miSection=
      s>=58&&s<75;

    setText(

      annotation,

      miSection

        ?tr("実 — MI · FRUIT","実")

        :""
    );

    const axisAlpha=cap.axisLabels

      ?progress(s,18,19)*
        (1-progress(s,29,30))

      :0;

    $("pillar-label").style.opacity=
      String(axisAlpha);

    $("bridge-label").style.opacity=
      String(axisAlpha);

    annotation.style.opacity=

      miSection

        ?String(progress(s,58,59))

        :"0";
  }

  function title(s){

    const stage=
      TIMELINE[indexAt(TIMELINE,s)];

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

      stage.start===OPENING_OFFSET
        ?1
        :s-stage.start,

      true
    );
  }

  /* MUSUBI TRANSFORMATION */

  function transformTitle(trans,s){

    showSingle();

    if(jp.dataset.key!=="transform"){

      jp.innerHTML=
        '<span id="ai">合</span>'+
        '<span id="ki">気</span>'+
        '<span id="mu"><span id="old">結</span>'+
        '<span id="new">産</span></span>'+
        '<span id="bi">び</span>';

      jp.dataset.key="transform";
    }

    reveal(jp,1,true);

    jp.style.opacity="1";

    fitTitle("合気産び");

    const ai=$("ai");
    const mu=$("mu");
    const ki=$("ki");

    const old=$("old");
    const newKanji=$("new");
    const bi=$("bi");

    ai.style.width=
      trans.slot+"em";

    ai.style.opacity=
      trans.landing;

    ai.style.color="#9e2824";

    ai.style.transform=

      reduced.matches

        ?"none"

        :`scale(${1+.16*pulse(s,39.1,41)})`;

    const enlargement=
      reduced.matches

        ?0

        :trans.muEnlargement;

    old.style.opacity=
      trans.oldOpacity;

    newKanji.style.opacity=
      trans.newOpacity;

    const size=
      1+.60*enlargement;

    mu.style.width=
      size+"em";

    old.style.transform=
      newKanji.style.transform=
      `scale(${size})`;

    old.style.color=
      "var(--am-shu)";

    newKanji.style.color=`rgb(
      ${Math.round(lerp(118,176,trans.finalGold))},
      ${Math.round(lerp(80,42,trans.finalGold))},
      ${Math.round(lerp(22,32,trans.finalGold))}
    )`;

    newKanji.style.webkitTextStroke="0";

    ki.style.opacity=
      bi.style.opacity="1";

    ki.style.color=
      "var(--am-shu)";

    ki.style.webkitTextStroke="0";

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

        (a.left-rect.left+a.width/2)/
        artScale,

        smooth((trans.relay-.42)/.58)
      );

      const y=lerp(

        H*.48,

        (a.top-rect.top+a.height/2)/
        artScale,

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

  /* PLAYBACK CONTROL DISPLAY */

  function updateControls(){

    const activeEvent=
      manualEvent===null

        ?indexAt(CAPTIONS,clock)

        :manualEvent;

    const reviewing=
      manualEvent!==null;

    const icon=
      paused||reviewing

        ?icons.play

        :icons.pause;

    const label=reviewing

      ?tr(
        "Resume continuous playback",
        "連続再生に戻る"
      )

      :paused

        ?tr(
          "Resume animation",
          "再生"
        )

        :tr(
          "Pause animation",
          "一時停止"
        );

    if(pause.dataset.icon!==icon){

      pause.innerHTML=icon;
      pause.dataset.icon=icon;
    }

    pause.setAttribute(
      "aria-label",label
    );

    pause.title=label;

    const backLabel=tr(
      "Previous narrative event — repeat",
      "前の場面を繰り返す"
    );

    const nextLabel=tr(
      "Next narrative event — repeat",
      "次の場面を繰り返す"
    );

    back.disabled=
      activeEvent===0;

    next.disabled=
      activeEvent===CAPTIONS.length-1;

    back.setAttribute(
      "aria-label",backLabel
    );

    next.setAttribute(
      "aria-label",nextLabel
    );

    back.title=backLabel;
    next.title=nextLabel;

    $("shell").dataset.playbackMode=

      reviewing

        ?"repeat"

        :paused

          ?"paused"

          :"continuous";

    $("playback").setAttribute(

      "aria-label",

      reviewing

        ?tr(

          `Repeating narrative event ${activeEvent+1} of ${CAPTIONS.length}`,

          `場面 ${activeEvent+1} / ${CAPTIONS.length} を繰り返しています`

        )

        :tr(
          "Playback controls",
          "再生操作"
        )
    );
  }

  /* MAIN RENDERER */

  function draw(){

    if(disposed)return;

    const s=clock;
    const t=motionTime(s);

    const X=W/2;
    const Y=H*.48;

    updateText(s);

    main.clearRect(
      0,0,W,H
    );

    drawBackground(
      X,Y,motionTime(s)
    );

    relay.style.opacity=0;

    /* No final fade in manual repeat mode. */

    const exit=
      reduced.matches||manualEvent!==null

        ?1

        :1-progress(s,82,84);

    cv.style.opacity=exit;
    overlay.style.opacity=exit;

    if(s<18){

      drawLivingField({
        X,Y,t,

        join:progress(s,10.8,15.8),

        harmony:0,
        generativity:0,
        axis:0
      });

      title(s);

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

    }else{

      const growth=
        progress(s,76.2,79.4);

      const fruitGrowth=
        .75*progress(s,65.8,73)+
        .25*growth;

      drawLivingField({
        X,Y,t,
        join:1,
        harmony:1,

        generativity:
          progress(s,56,63.8),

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

    updateControls();
  }

  /* RESPONSIVE FOLIO */

  function resize(){

    if(disposed)return;

    const mount=$("art-mount");

    artScale=fieldOnly

      ?1

      :(mount.clientWidth||360)/360;

    $("folio").style.setProperty(
      "--art-scale",
      String(artScale)
    );

    const w=
      cv.clientWidth||
      host.clientWidth||
      340;

    const h=
      cv.clientHeight||350;

    const d=Math.min(

      3,

      Math.max(

        1,

        Math.min(
          window.devicePixelRatio||1,
          2
        )*artScale
      )
    );

    if(
      cv.width===Math.round(w*d)&&
      cv.height===Math.round(h*d)&&
      W===w&&
      H===h&&
      DPR===d
    )return;

    W=w;
    H=h;
    DPR=d;

    cv.width=Math.round(W*d);
    cv.height=Math.round(H*d);

    main.setTransform(
      d,0,0,d,0,0
    );

    draw();
  }

  /* CONTINUOUS AND MANUAL PLAYBACK */

  function canAnimate(){

    return(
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

      frame=
        requestAnimationFrame(tick);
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

    const dt=previous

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

    if(manualEvent!==null){

      const a=
        CAPTIONS[manualEvent].start;

      const b=
        eventEnd(manualEvent);

      const duration=b-a;

      if(clock>=b){

        clock=
          a+(clock-a)%duration;
      }

    }else if(clock>=CORE_DURATION){

      clock=
        OPENING_OFFSET+
        (clock-OPENING_OFFSET)%
        PLAY_DURATION;
    }

    if(now-lastDraw>=30){

      draw();

      lastDraw=now;
    }

    schedule();
  }

  /* MANUAL NARRATIVE NAVIGATION */

  function navigateEvent(direction){

    const current=
      manualEvent===null

        ?indexAt(CAPTIONS,clock)

        :manualEvent;

    const target=Math.max(

      0,

      Math.min(
        CAPTIONS.length-1,
        current+direction
      )
    );

    if(target===current)return;

    manualEvent=target;

    if(reduced.matches){

      clock=Math.max(

        CAPTIONS[target].start,

        eventEnd(target)-.2
      );

      paused=true;

    }else{

      clock=CAPTIONS[target].start;
      paused=false;
    }

    previous=0;
    lastDraw=0;

    draw();

    updatePlayback();
  }

  back.onclick=()=>
    navigateEvent(-1);

  next.onclick=()=>
    navigateEvent(1);

  pause.onclick=()=>{

    if(manualEvent!==null){

      manualEvent=null;
      paused=false;

    }else{

      paused=!paused;
    }

    previous=0;
    lastDraw=0;

    draw();

    updatePlayback();
  };

  /* LANGUAGE CONTROLLER */

  function applyLanguage(){

    $("shell").lang=language;

    $("folio-head")
      .querySelector(".work-sub")
      .textContent=tr(
        "The Generative Birth of Seito-ryū",
        "合気産びによる聖都流の誕生"
      );

    $("language").setAttribute(

      "aria-label",

      tr(
        "Language",
        "言語"
      )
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
        "THE HEAVENLY PILLAR",
        "天之御柱"
      )
    );

    setText(

      $("bridge-label"),

      tr(
        "THE GOLDEN BRIDGE",
        "黄金の橋"
      )
    );

    cv.setAttribute(

      "aria-label",

      tr(

        "White and indigo ink enter relationship. The Golden Bridge and Heavenly Pillar appear together. Vermilion Ai emerges at its centre. The fruits of the two Mi musubis unite to form the seed of Seito.",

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

    updateControls();
  }

  function changeLanguage(nextLanguage){

    if(language===nextLanguage)return;

    language=nextLanguage;

    try{

      localStorage.setItem(
        LANG_KEY,
        language
      );

    }catch{}

    applyLanguage();

    draw();
  }

  $("lang-en").onclick=()=>
    changeLanguage("en");

  $("lang-ja").onclick=()=>
    changeLanguage("ja");

  applyLanguage();

  /* REDUCED MOTION */

  const onMotion=()=>{

    if(reduced.matches){

      paused=true;
      manualEvent=null;
      clock=81;

      draw();
    }

    updatePlayback();
  };

  reduced.addEventListener?.(
    "change",
    onMotion
  );

  /* VIEWPORT MANAGEMENT */

  const observer=

    typeof ResizeObserver!=="undefined"

      ?new ResizeObserver(()=>{

        resize();

        if(fullViewportStart){

          scheduleViewport();
        }
      })

      :null;

  observer?.observe(cv);

  if(!fieldOnly){

    observer?.observe(
      $("art-mount")
    );
  }

  function checkViewport(){

    visibilityFrame=0;

    if(disposed)return;

    const vv=window.visualViewport;

    const top=

      vv

        ?vv.offsetTop

        :0;

    const bottom=
      top+
      (
        vv
          ?vv.height
          :window.innerHeight
      );

    const header=
      document.querySelector(".site-header");

    const headerBottom=

      header

        ?header.getBoundingClientRect().bottom

        :top;

    const upper=Math.min(

      bottom,

      Math.max(top,headerBottom)
    );

    const height=bottom-upper;

    const whole=
      scene.getBoundingClientRect();

    const field=
      cv.getBoundingClientRect();

    const inView=r=>Math.max(

      0,

      Math.min(r.bottom,bottom)-
      Math.max(r.top,upper)
    );

    const tolerance=4;

    if(!viewportStarted){

      const wholeFits=
        whole.height<=height+tolerance;

      const fieldFits=
        field.height<=height+tolerance;

      const ready=wholeFits

        ?inView(whole)>=
          whole.height-tolerance

        :fieldFits

          ?inView(field)>=
            field.height-tolerance

          :inView(field)>=
            height-tolerance;

      viewportStarted=
        height>0&&
        field.height>0&&
        ready;
    }

    visible=
      viewportStarted&&
      height>0&&
      inView(field)>1;

    updatePlayback();
  }

  function scheduleViewport(){

    if(!visibilityFrame&&!disposed){

      visibilityFrame=
        requestAnimationFrame(checkViewport);
    }
  }

  const intersection=

    !fullViewportStart&&

    typeof IntersectionObserver!=="undefined"

      ?new IntersectionObserver(entries=>{

        visible=
          entries[0]?.isIntersecting??true;

        updatePlayback();

      },{threshold:.01})

      :null;

  intersection?.observe(scene);

  if(fullViewportStart){

    window.addEventListener(

      "scroll",

      scheduleViewport,

      {passive:true}
    );

    window.addEventListener(
      "resize",
      scheduleViewport
    );

    window.visualViewport?.addEventListener(
      "resize",
      scheduleViewport
    );

    window.visualViewport?.addEventListener(
      "scroll",
      scheduleViewport
    );
  }

  const onVisibility=()=>{

    if(fullViewportStart){

      scheduleViewport();
    }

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

  const onFonts=()=>{

    if(!disposed){

      draw();

      if(fullViewportStart){

        scheduleViewport();
      }
    }
  };

  document.fonts?.ready.then(onFonts);

  resize();

  if(fullViewportStart){

    scheduleViewport();
  }

  updatePlayback();

  /* HIDE REDUNDANT HOMEPAGE INTRODUCTION */

  const prelude=fieldOnly

    ?null

    :host.closest(
      "#aiki-musubi-visualization"
    )?.previousElementSibling;

  const duplicate=

    prelude?.matches(".visualization-prelude")

      ?prelude

      :null;

  const wasHidden=duplicate?.hidden;

  if(duplicate){

    duplicate.hidden=true;
  }

  /* CLEANUP */

  return()=>{

    if(duplicate){

      duplicate.hidden=wasHidden;
    }

    disposed=true;

    stop();

    observer?.disconnect();
    intersection?.disconnect();

    if(visibilityFrame){

      cancelAnimationFrame(
        visibilityFrame
      );
    }

    window.removeEventListener(
      "scroll",
      scheduleViewport
    );

    window.removeEventListener(
      "resize",
      scheduleViewport
    );

    window.visualViewport?.removeEventListener(
      "resize",
      scheduleViewport
    );

    window.visualViewport?.removeEventListener(
      "scroll",
      scheduleViewport
    );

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

/* INDEPENDENT WEB COMPONENT */

export class SeitoRyuMusubiElement extends HTMLElement{

  static observedAttributes=[
    "mode",
    "start",
    "controls",
    "autoplay",
    "viewport-start"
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

/* END — V1.9.13 KONSHI KINJI
   APPROVED TYPOGRAPHIC HIERARCHY
   FIXED 360:520 FOLIO
*/
