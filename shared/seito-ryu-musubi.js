/* SEITO-RYU MUSUBI V1.9.12 — KONSHI KINJI
   Cumulative Directed Illumination
   Adaptive Rendering Optimization
   Original 80-second bilingual choreography
   Fixed 360:520 manuscript folio
*/

const PAPER_URL = new URL("./konshi-paper.jpg", import.meta.url).href;
const MON_URL = new URL("../assets/seito-mon.png", import.meta.url).href;

const TAU = Math.PI * 2;
const CORE_DURATION = 84;
const OPENING_OFFSET = 4;
const PLAY_DURATION = CORE_DURATION - OPENING_OFFSET;

const STYLE = {
  speed: 8,
  radiation: .13,
  trails: 1,
  sphereFinalRadius: 2.75
};

const GOLD = {
  core: "#fff1b5",
  light: "#fff9df",
  halo: "#e4b442",
  edge: "#8a641b",
  text: "#f2d07f",
  rgb: [247,222,155]
};

const BRUSH = '"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
const SERIF = '"Bodoni 72",Baskerville,"Iowan Old Style","Times New Roman",serif';

const LIGHT = {
  ignition: .55,
  handoff: .65,
  definition: .20,
  intensity: 1,
  pigments: {
    white: {
      core: "#fffef5",
      middle: "rgba(255,249,222,.90)",
      halo: "rgba(249,231,180,.48)",
      edge: "rgba(255,243,205,0)",
      outline: "rgba(255,250,231,.60)",
      shadow: "rgba(29,48,67,.18)",
      glow: "rgba(255,252,231,.85)"
    },
    indigo: {
      core: "#f5faff",
      middle: "rgba(175,215,255,.90)",
      halo: "rgba(102,161,224,.48)",
      edge: "rgba(92,149,214,0)",
      outline: "rgba(25,51,83,.45)",
      shadow: "rgba(18,39,68,.18)",
      glow: "rgba(191,222,255,.86)"
    },
    shu: {
      core: "#fff1df",
      middle: "rgba(255,153,119,.94)",
      halo: "rgba(230,76,49,.48)",
      edge: "rgba(205,63,40,0)",
      outline: "rgba(116,36,30,.43)",
      shadow: "rgba(92,30,24,.18)",
      glow: "rgba(255,180,145,.90)"
    },
    gold: {
      core: "#fffef1",
      middle: "rgba(255,226,139,.95)",
      halo: "rgba(228,180,66,.54)",
      edge: "rgba(228,180,66,0)",
      outline: "rgba(125,88,30,.40)",
      shadow: "rgba(94,62,22,.18)",
      glow: "rgba(255,239,180,.92)"
    }
  }
};

/* Adaptive quality profiles */

const QUALITY = [
  {name:"constrained", fps:30, dpr:1, trails:56},
  {name:"balanced", fps:30, dpr:1.5, trails:76},
  {name:"high", fps:60, dpr:3, trails:76}
];

const clamp = v => Math.max(0,Math.min(1,v));
const smooth = v => {
  const u=clamp(v);
  return u*u*(3-2*u);
};
const lerp = (a,b,t) => a+(b-a)*t;
const progress = (s,a,b) => smooth((s-a)/(b-a));
const pulse = (s,a,b) => Math.sin(Math.PI*clamp((s-a)/(b-a)));
const round = v => Math.round(v*1000)/1000;
const quantize = v => Math.round(clamp(v)*16)/16;

function random(i){
  const n=Math.sin(i*127.1+311.7)*43758.5453;
  return n-Math.floor(n);
}

function indexAt(items,s){
  let i=0;
  while(i+1<items.length&&s>=items[i+1].start)i++;
  return i;
}

function mixColor(a,b,t){
  const aa=parseInt(a.slice(1),16);
  const bb=parseInt(b.slice(1),16);
  const r=Math.round(lerp((aa>>16)&255,(bb>>16)&255,t));
  const g=Math.round(lerp((aa>>8)&255,(bb>>8)&255,t));
  const bl=Math.round(lerp(aa&255,bb&255,t));
  return `rgb(${r},${g},${bl})`;
}

/* PRINCIPAL TITLES */

const TIMELINE = [
  {jp:"気",en:"Ki",heading:"Ki — Energy",
    meaning:"Created potential energy.",start:4,duration:6},
  {jp:"気結び",en:"Ki musubi",heading:"Ki musubi",
    meaning:"Energies enter into relationship.",start:10,duration:30.5},
  {jp:"合気結び",en:"Aiki musubi",heading:"Aiki musubi",
    meaning:"Ai joins Ki musubi, bringing the relationship into harmony.",
    start:40.5,duration:11},
  {jp:"合気産び",en:"Aiki Musubi",heading:"Aiki Musubi",
    meaning:"Harmonized energies spontaneously bear fruit.",
    start:51.5,duration:13.5},
  {jp:"実結び・実産び",en:"Mi musubi / Mi Musubi",
    heading:"Mi musubi / Mi Musubi",
    meaning:"Fruition through cultivation and spontaneous generation.",
    start:65,duration:10},
  {jp:"聖都",en:"Seito",heading:"Seito — The Holy City",
    meaning:"Together, these fruits give rise to the seed of the Holy City.",
    start:75,duration:9}
];

export const STAGES = Object.freeze(
  TIMELINE.map(stage=>Object.freeze({
    ...stage,start:stage.start-OPENING_OFFSET
  }))
);

/* BILINGUAL NARRATION */

const CAPTIONS = [
  {start:4,meaning:"Created potential energy.",
    ja:"創造された潜在的なエネルギー。"},
  {start:10,meaning:"Energies enter into relationship.",
    ja:"気と気が結び合う。"},
  {start:18,
    meaning:"Heaven and Earth connect, bringing the relationship into alignment with celestial order.",
    ja:"天地がつながり、その関係が天の理に沿い始める。",
    axisLabels:true},
  {start:30,meaning:"Ai emerges.",
    ja:"合が生まれる。"},
  {start:35,
    meaning:"Ai joins Ki musubi, bringing the relationship into harmony.",
    ja:"合が気結びに加わり、調和が生まれる。"},
  {start:44,
    meaning:"Through their union, the relationship becomes generative.",
    ja:"その結びが、産み出す働きへと変わる。"},
  {start:58,
    meaning:"Harmonized energies spontaneously bear fruit.",
    ja:"調和した気は、おのずと実を結ぶ。",
    annotation:"実 — Mi · Fruit",annotationJa:"実"},
  {start:65,
    meaning:"Fruition through cultivation and spontaneous generation.",
    ja:"培われる実りと、おのずと生まれる実り。"},
  {start:75,
    meaning:"Together, these fruits gave rise to the seed of the Holy City.",
    ja:"二つの実りが、聖都の種となる。"}
];

const FRUITS = [
  {jp:"実結び",en:"Mi musubi",
    meaning:"Cultivated fruition",ja:"培われる実り"},
  {jp:"実産び",en:"Mi Musubi",
    meaning:"Generative fruition",ja:"おのずと生まれる実り"}
];

/* ORIGINAL CHOREOGRAPHY */

function transformation(s){
  const nucleus=progress(s,33,34.6);
  const harmony=progress(s,32.2,34.5);

  return {
    nucleus,
    harmony,
    third:harmony,
    axis:progress(s,18.8,25),
    pillar:progress(s,18.8,25),
    aiPresence:progress(s,30.8,32.2),
    relay:progress(s,36.6,39.6),
    landing:progress(s,39.1,40.5),
    slot:progress(s,36.6,39.6),
    relayOpacity:progress(s,35.7,36.6)*
      (1-progress(s,39.1,40.5)),
    kiPulse:pulse(s,44,46),
    muFocus:progress(s,46,47.5)*
      (1-progress(s,53,55)),
    oldOpacity:1-progress(s,49,50.2),
    newOpacity:progress(s,50,51.5),
    finalGold:progress(s,53,55),
    generativity:progress(s,56,63.8),
    centerPulse:pulse(s,32.2,34.6),
    releasePulse:pulse(s,35.7,36.6)
  };
}

/* CUMULATIVE ILLUMINATION
   Newly introduced elements remain illuminated.
   Dissipation begins only after their section concludes.
*/

const FOCUS = [
  [4,10,"ki",1],
  [10,18,"relationship",1],
  [18.8,30,"axis",1],
  [18.8,30,"axisLetters",1],
  [18.3,30,"axisLabels",1],
  [30.8,44,"ai",1],
  [33,44,"nucleus",.85],
  [32.2,44,"rings",.75],
  [35.7,44,"relay",1],
  [39.1,44,"landedAi",1],
  [44,58,"kiTitle",1],
  [46,58,"mu",1],
  [51.5,58,"generatedTitle",1],
  [56,65,"fruit",1],
  [58.7,75,"mi",1],
  [58,75,"annotation",1],
  [65,75,"pair",1],
  [73,84,"seed",1]
];

function sustainedLight(s,a,b,weight=1){
  if(s<a||s>=b+LIGHT.handoff)return 0;

  const rise=progress(s,a,a+LIGHT.ignition);
  const fall=s<b?1:1-progress(s,b,b+LIGHT.handoff);

  return clamp(rise*fall*weight*LIGHT.intensity);
}

function attention(s){
  const out={};

  for(const [a,b,key,weight] of FOCUS){
    out[key]=sustainedLight(s,a,b,weight);
  }

  const stage=TIMELINE[indexAt(TIMELINE,s)];
  const cap=CAPTIONS[indexAt(CAPTIONS,s)];

  out.title=progress(s,stage.start,stage.start+.55);
  out.narration=progress(s,cap.start,cap.start+.65);

  return out;
}

function motionTime(s){
  return STYLE.speed*s;
}

/* MANUSCRIPT FOLIO */

const CSS = `
:host{
  display:block;width:100%;min-width:0;
  --am-paper:var(--paper,#e8d7c7);
  --am-ink:var(--ink,#171411);
  --am-shu:var(--shu,#b02a20);
  --am-muted:var(--muted,#6b645d);
  --am-gold-text:${GOLD.text};
  --am-brush:var(--brush,${BRUSH});
  --am-serif:${SERIF};
}
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
.am-shell{
  width:100%;min-width:0;overflow:hidden;
  background:transparent;color:var(--am-ink);
  font-family:var(--am-serif);text-align:center;line-height:1.45
}
#scene,#field-wrap{position:relative;width:100%}
#field-wrap{background:transparent;isolation:isolate}
#field{
  position:relative;display:block;width:100%;
  height:clamp(220px,68vw,400px);background:transparent
}
#toolbar{
  position:relative;z-index:3;display:flex;align-items:center;
  justify-content:center;gap:18px;padding:2px 0 5px
}
#language,#playback{display:flex;align-items:center;gap:4px}
.am-control{
  display:grid;place-items:center;min-width:40px;min-height:44px;
  padding:0 6px;border:0;border-radius:0;background:transparent;
  color:var(--am-muted);font:600 12px/1 var(--am-serif);
  cursor:pointer;touch-action:manipulation
}
.am-control svg{
  width:16px;height:16px;fill:none;stroke:currentColor;
  stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round
}
.am-control:hover:not(:disabled):not([aria-pressed="true"]){
  color:var(--am-shu)
}
.am-control:focus-visible{
  outline:2px solid var(--am-shu);outline-offset:2px
}
.am-control[aria-pressed="true"]{
  color:var(--am-shu);text-decoration:underline;
  text-underline-offset:4px
}
.am-control:disabled{opacity:.38;cursor:default}
.am-shell[lang="ja"] #meaning,
.am-shell[lang="ja"] .fruit-meaning,
.am-shell[lang="ja"] #annotation,
.am-shell[lang="ja"] #pillar-label,
.am-shell[lang="ja"] #bridge-label{
  font-family:"Hiragino Mincho ProN","Yu Mincho",
    "Noto Serif CJK JP",serif;line-height:1.5
}
#annotation,#pillar-label,#bridge-label{
  position:absolute;left:12px;max-width:40%;z-index:1;
  pointer-events:none;color:var(--am-gold-text);
  font:normal 600 clamp(12px,3.4vw,15px)/1.2 var(--am-serif);
  text-align:left;opacity:0;paint-order:stroke fill
}
#annotation{bottom:12px;max-width:38%}
#pillar-label{top:48px}
#bridge-label{bottom:12px}
#narration{
  display:grid;place-items:center;min-height:66px;
  padding:2px 12px 4px;background:transparent
}
#identity{
  display:grid;align-items:center;min-height:82px;
  padding:0 8px 2px;background:transparent
}
#single{display:grid;justify-items:center;gap:3px;min-width:0}
#jp,.fruit-jp{
  font-family:var(--am-brush);font-size:clamp(30px,9vw,46px);
  line-height:1.3;white-space:nowrap;color:var(--am-shu);
  font-weight:400;paint-order:stroke fill
}
#jp{min-height:1.3em;max-width:100%}
#jp span{display:inline-block}
#heading,.fruit-en{
  font-family:var(--am-serif);font-size:21px;line-height:1.25;
  letter-spacing:.025em;color:var(--am-ink);
  max-width:100%;overflow-wrap:anywhere
}
#meaning,.fruit-meaning{
  margin:0;color:var(--am-muted);font-family:var(--am-serif);
  font-style:normal;font-size:17px;line-height:1.4
}
#meaning{
  color:#292722;font-weight:500;
  font-size:clamp(16px,4.5vw,19px);line-height:1.3;
  max-width:600px
}
#ai{text-align:center;overflow:visible}
#mu{
  position:relative;width:1em;height:1.3em;
  vertical-align:bottom;transform-origin:center
}
#jp #mu span{
  position:absolute;inset:0;display:grid;place-items:center;
  transform-origin:center
}
#mi-overlay{
  position:absolute;inset:0;width:100%;height:100%;
  pointer-events:none;z-index:2
}
.fruit-mi{display:inline-block;transform-origin:center}
#relay{
  position:absolute;top:0;left:0;opacity:0;
  pointer-events:none;z-index:2;color:#f78a74;
  font-family:var(--am-brush);paint-order:stroke fill
}
#pair{
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;width:100%;max-width:520px;margin:auto
}
.fruit{
  display:grid;justify-items:center;align-content:start;
  gap:3px;min-width:0;padding:3px 2px
}
.fruit+.fruit{border-left:1px solid #b8a68e66}
.fruit-jp{color:var(--am-gold-text);font-size:clamp(27px,8vw,40px)}
.fruit-en{font-size:20px}
.fruit-meaning{font-size:16px}
.am-field-only #field{height:clamp(250px,82vw,390px)}

@media(max-width:390px){
  #field{height:clamp(210px,65vw,260px)}
  #identity{min-height:78px}
  #narration{min-height:66px}
  #heading{font-size:19px}
  .fruit-en{font-size:18px}
  .fruit-meaning{font-size:15px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important}
}

.am-shell:not(.am-field-only){padding-top:0}
.am-shell:not(.am-field-only) #art-mount{
  position:relative;width:100%;max-width:540px;
  margin:0 auto;aspect-ratio:360/520
}
@supports not (aspect-ratio:1/1){
  .am-shell:not(.am-field-only) #art-mount::before{
    content:"";display:block;padding-top:144.444444%
  }
}
.am-shell:not(.am-field-only) #folio{
  position:absolute;left:0;top:0;width:360px;height:520px;
  transform-origin:top left;transform:scale(var(--art-scale,1));
  background:#20364d url(${PAPER_URL}) center/100% 100%;
  box-shadow:inset 0 0 0 1px #bca271,0 3px 9px #273b4b24;
  overflow:hidden;color:#f3e5bd;hyphens:none;
  -webkit-hyphens:none;word-break:normal;overflow-wrap:normal
}
.am-shell:not(.am-field-only) #folio::after{
  content:"";position:absolute;inset:9px;
  border:1px solid #ba9c5d85;pointer-events:none;z-index:4
}
.am-shell:not(.am-field-only) #folio-head{
  height:91px;display:grid;place-content:center;
  justify-items:center;gap:3px;position:relative;padding:12px 16px 0
}
#folio-head .mon-small{
  position:absolute;left:15px;top:18px;width:27px;height:27px;
  object-fit:contain
}
#folio-head .work-jp{
  font:400 30px/1.15 var(--am-brush);
  color:#f8d688;letter-spacing:.035em;
  -webkit-text-stroke:.35px rgba(125,88,30,.32);
  paint-order:stroke fill;
  text-shadow:0 .4px .7px rgba(72,49,22,.16)
}
#folio-head .work-en{
  font:600 12px/1.2 var(--am-serif);letter-spacing:.12em;
  color:#f2d086;font-variant-caps:small-caps
}
#folio-head .work-sub{
  font:italic 11.5px/1.22 var(--am-serif);color:#f6eedb;
  max-width:310px;text-wrap:balance;white-space:normal;
  hyphens:none;overflow-wrap:normal
}
.am-shell:not(.am-field-only) #scene{
  position:relative;width:360px;height:370px;
  background:transparent;overflow:visible
}
.am-shell:not(.am-field-only) #field{height:258px}
.am-shell:not(.am-field-only) #identity{
  height:65px;min-height:0;padding:0 14px;
  align-items:center;overflow:visible
}
.am-shell:not(.am-field-only) #single{gap:0}
.am-shell:not(.am-field-only) #jp{
  line-height:1.05;color:#f8d486;letter-spacing:.02em
}
.am-shell:not(.am-field-only) #heading{
  font-size:17px;line-height:1.15;letter-spacing:.055em;
  font-variant-caps:small-caps;overflow-wrap:normal;
  word-break:normal;text-wrap:balance;color:#f8d890
}
.am-shell:not(.am-field-only) #pair{gap:8px;padding:0 15px}
.am-shell:not(.am-field-only) .fruit{gap:2px;padding:0 2px}
.am-shell:not(.am-field-only) .fruit+.fruit{border-color:#9c874e55}
.am-shell:not(.am-field-only) .fruit-jp{font-size:25px;line-height:1.15}
.am-shell:not(.am-field-only) .fruit-en{
  font-size:15px;font-variant-caps:small-caps;
  overflow-wrap:normal;word-break:normal;white-space:nowrap;
  color:#f8d890
}
.am-shell:not(.am-field-only) .fruit-meaning{
  font-size:11.5px;color:#faf1df;line-height:1.15;
  hyphens:none;overflow-wrap:normal;word-break:normal
}
.am-shell:not(.am-field-only) #narration{
  height:47px;min-height:0;padding:0 22px;align-items:center
}
.am-shell:not(.am-field-only) #meaning{
  font-size:14px;line-height:1.24;color:#faf1df;text-wrap:balance;
  overflow-wrap:normal;word-break:normal;max-width:316px;
  hyphens:none
}
.am-shell:not(.am-field-only) #pillar-label,
.am-shell:not(.am-field-only) #bridge-label{
  top:34px;bottom:auto;max-width:112px;
  font-weight:600;font-size:10px;line-height:1.2;
  letter-spacing:.035em;color:#f4d384;text-transform:uppercase;
  text-wrap:balance;overflow-wrap:normal;word-break:normal
}
.am-shell:not(.am-field-only) #pillar-label{
  left:15px;right:auto;text-align:left
}
.am-shell:not(.am-field-only) #bridge-label{
  right:15px;left:auto;text-align:right
}
.am-shell:not(.am-field-only) #annotation{
  top:28px;bottom:auto;left:18px;max-width:34%;
  color:#f4d384;font-size:12px;font-weight:600;
  text-transform:uppercase
}
.am-shell:not(.am-field-only) #toolbar{
  height:48px;padding:0 14px;gap:16px;
  justify-content:center;align-items:center
}
.am-shell:not(.am-field-only) .am-control{
  min-height:44px;min-width:44px;padding:0 8px;
  font-size:13px;color:#eed8a8
}
.am-shell:not(.am-field-only) .am-control[aria-pressed="true"]{
  color:#fad887
}
.am-shell:not(.am-field-only) .am-control svg{width:19px;height:19px}
`;

/* SHARED CACHED PIGMENTS */

let SHARED_ASSETS=null;

function rng(seed){
  let v=seed>>>0;
  return ()=>{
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

  const base=kind==="indigo"?[65,114,165]:
    kind==="gold"?GOLD.rgb:
    kind==="shu"?[185,49,40]:[253,248.5,234];

  for(let y=0;y<n;y++){
    for(let x=0;x<n;x++){
      const u=(x+.5-n/2)/(n/2);
      const v=(y+.5-n/2)/(n/2);
      const a=Math.atan2(v,u);
      const edge=.88+
        .065*Math.sin(a*3+variant*1.8)+
        .045*Math.cos(a*7-variant)+
        .027*Math.sin(a*13+variant*3);
      const r=Math.hypot(u,v)/edge;
      const grain=rand();
      const cloud=.5+.25*Math.sin(u*19+v*9+variant)+
        .25*Math.cos(v*24-u*7);
      const body=(1-smooth((r-.15)/.84))*(.72+.28*cloud);
      const pool=Math.exp(-Math.pow((r-.79)/.075,2))*.19;
      const feather=1-smooth((r-.90)/.14);
      const alpha=clamp((body+pool)*feather*(.78+.22*grain));
      const stain=kind==="white"?smooth((r-.47)/.37)*.41:0;
      const idx=(y*n+x)*4;

      for(let k=0;k<3;k++){
        const channel=kind==="gold"
          ?lerp([228,180.5,66][k],base[k],1-smooth((r-.18)/.76))
          :lerp(base[k],[139,126,107][k],stain);
        d[idx+k]=channel+(grain-.5)*12;
      }

      d[idx+3]=Math.round(alpha*255);
    }
  }

  ctx.putImageData(img,0,0);
  return canvas;
}

function radialSprite(n,stops){
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=n;
  const ctx=canvas.getContext("2d");
  const h=n/2;
  const g=ctx.createRadialGradient(h,h,0,h,h,h);

  for(const [at,color] of stops)g.addColorStop(at,color);

  ctx.fillStyle=g;
  ctx.fillRect(0,0,n,n);
  return canvas;
}

function linearSprite(stops){
  const canvas=document.createElement("canvas");
  canvas.width=128;
  canvas.height=8;

  const ctx=canvas.getContext("2d");
  const g=ctx.createLinearGradient(0,0,128,0);

  for(const [at,color] of stops)g.addColorStop(at,color);

  ctx.fillStyle=g;
  ctx.fillRect(0,0,128,8);
  return canvas;
}

function getSharedAssets(){
  if(SHARED_ASSETS)return SHARED_ASSETS;

  const kinds=["white","indigo","gold","shu"];

  const stamps=Object.fromEntries(kinds.map(kind=>[
    kind,Array.from({length:3},(_,i)=>makeWash(kind,i))
  ]));

  const lights=Object.fromEntries(kinds.map(kind=>{
    const p=LIGHT.pigments[kind];
    return [kind,radialSprite(128,[
      [0,p.core],[.16,p.core],[.34,p.middle],
      [.62,p.halo],[1,p.edge]
    ])];
  }));

  const radiant=radialSprite(64,[
    [0,GOLD.light],[.28,GOLD.core],
    [.54,"rgba(228,180.5,66,.65)"],
    [1,"rgba(228,180.5,66,0)"]
  ]);

  const whiteHalo=radialSprite(96,[
    [0,"rgba(255,255,255,.86)"],
    [.42,"rgba(255,255,255,.48)"],
    [1,"rgba(255,255,255,0)"]
  ]);

  const seedGlow=radialSprite(96,[
    [0,GOLD.light],[.25,GOLD.core],
    [.5,"rgba(228,180.5,66,.55)"],
    [1,"rgba(228,180.5,66,0)"]
  ]);

  const pillar=linearSprite([
    [0,"rgba(228,180.5,66,0)"],
    [.25,"rgba(228,180.5,66,.17)"],
    [.5,"rgba(255,241,181,.92)"],
    [.75,"rgba(228,180.5,66,.17)"],
    [1,"rgba(228,180.5,66,0)"]
  ]);

  const pillarLight=linearSprite([
    [0,"rgba(228,180,66,0)"],
    [.28,"rgba(228,180,66,.20)"],
    [.5,"rgba(255,241,181,.68)"],
    [.72,"rgba(228,180,66,.20)"],
    [1,"rgba(228,180,66,0)"]
  ]);

  SHARED_ASSETS={
    stamps,lights,radiant,whiteHalo,
    seedGlow,pillar,pillarLight
  };

  return SHARED_ASSETS;
}

/* CACHED KANJI RENDERING
   Exterior luminosity and interior definition are separate.
*/

const GLYPH_SIZE=48;
const GLYPH_DPR=2;
const GLYPH_CACHE=new Map();

function createGlyphSprite(value,font,color,kind,illuminated){
  const pigment=LIGHT.pigments[kind]||LIGHT.pigments.gold;
  const canvas=document.createElement("canvas");
  const measure=canvas.getContext("2d");

  measure.font=`${GLYPH_SIZE}px ${font}`;

  const metrics=measure.measureText(value);
  const width=Math.ceil(Math.max(GLYPH_SIZE,metrics.width)+64);
  const height=GLYPH_SIZE*2+64;

  canvas.width=Math.ceil(width*GLYPH_DPR);
  canvas.height=Math.ceil(height*GLYPH_DPR);

  const ctx=canvas.getContext("2d");

  ctx.setTransform(GLYPH_DPR,0,0,GLYPH_DPR,0,0);
  ctx.font=`${GLYPH_SIZE}px ${font}`;
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.lineJoin="round";
  ctx.miterLimit=2;

  const x=width/2,y=height/2;

  if(illuminated){
    ctx.fillStyle=color;
    ctx.shadowColor=pigment.glow;
    ctx.shadowBlur=15*GLYPH_DPR;
    ctx.fillText(value,x,y);
  }else{
    ctx.strokeStyle=pigment.outline;
    ctx.lineWidth=GLYPH_SIZE*.095*LIGHT.definition;
    ctx.strokeText(value,x,y);

    ctx.fillStyle=color;
    ctx.shadowColor=pigment.shadow;
    ctx.shadowBlur=.7*GLYPH_DPR;
    ctx.shadowOffsetY=.35*GLYPH_DPR;
    ctx.fillText(value,x,y);
  }

  return {canvas,width,height};
}

function cachedGlyph(value,font,color,kind){
  const key=[value,font,color,kind].join("|");

  if(GLYPH_CACHE.has(key))return GLYPH_CACHE.get(key);

  const entry={
    normal:createGlyphSprite(value,font,color,kind,false),
    light:createGlyphSprite(value,font,color,kind,true)
  };

  if(GLYPH_CACHE.size>=96){
    GLYPH_CACHE.delete(GLYPH_CACHE.keys().next().value);
  }

  GLYPH_CACHE.set(key,entry);
  return entry;
}

/* PRECOMPUTED ORGANIC GEOMETRY */

const RING_POINTS=Array.from({length:4},(_,variant)=>
  Array.from({length:97},(_,j)=>{
    const a=j/96*TAU;
    const r=1+.007*Math.sin(a*7+variant)+
      .004*Math.cos(a*13-variant);
    return [r*Math.cos(a),r*Math.sin(a)];
  })
);

const TRAIL_CACHE=new Map();

function trailGeometry(count){
  if(TRAIL_CACHE.has(count))return TRAIL_CACHE.get(count);

  const points=[];

  for(let j=count;j>=1;j--){
    const u=j/count;
    points.push({
      j,u,
      spread:.91*Math.sin(u*Math.PI/2),
      size:.035+.67*Math.pow(1-u,1.15),
      fade:Math.pow(1-u,.65)
    });
  }

  TRAIL_CACHE.set(count,points);
  return points;
}

/* WEB COMPONENT */

function mountVisualization(host){
  const root=host.shadowRoot||host.attachShadow({mode:"open"});
  const fieldOnly=host.getAttribute("mode")==="field";
  const fullViewportStart=host.getAttribute("viewport-start")==="full";
  const controls=host.getAttribute("controls")!=="false"&&!fieldOnly;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile=window.matchMedia("(pointer:coarse)").matches;

  const initial=host.hasAttribute("start")
    ?Number(host.getAttribute("start")):(fieldOnly?77:0);

  const start=Number.isFinite(initial)
    ?OPENING_OFFSET+Math.max(0,Math.min(PLAY_DURATION-.01,initial))
    :OPENING_OFFSET;

  const LANG_KEY="seito-ryu-musubi-language";
  let language="en";

  try{
    if(localStorage.getItem(LANG_KEY)==="ja")language="ja";
  }catch{}

  const tr=(en,ja)=>language==="ja"?ja:en;

  const icons={
    back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>',
    pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14m6-14v14"/></svg>',
    play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>'
  };

  root.innerHTML=`
    <style>${CSS}</style>
    <section id="shell" lang="${language}"
      class="am-shell${fieldOnly?" am-field-only":""}">
      <div id="art-mount"><div id="folio">
        <header id="folio-head" ${fieldOnly?"hidden":""}>
          <img class="mon-small" alt="" src="${MON_URL}">
          <div class="work-jp" lang="ja">合気産びの武</div>
          <div class="work-en">Aiki Musubi no Bu</div>
          <div class="work-sub">The Generative Birth of Seito-ryū</div>
        </header>
        <div id="scene">
          <div id="field-wrap">
            <canvas id="field" role="img"
              aria-label="The generative birth of Seito-ryū"></canvas>
            <div id="annotation" aria-hidden="true"></div>
            <div id="pillar-label" aria-hidden="true">The Heavenly Pillar</div>
            <div id="bridge-label" aria-hidden="true">The Golden Bridge</div>
          </div>
          <div id="identity" ${fieldOnly?"hidden":""}>
            <div id="single">
              <div id="jp" lang="ja">気</div>
              <div id="heading">Ki — Energy</div>
            </div>
            <div id="pair" hidden>
              ${FRUITS.map((f,i)=>`
                <div class="fruit">
                  <div id="fruit-jp-${i}" class="fruit-jp" lang="ja"><span
                    id="mi-${i}" class="fruit-mi">実</span>${f.jp.slice(1)}</div>
                  <div id="fruit-en-${i}" class="fruit-en">${f.en}</div>
                  <p id="fruit-meaning-${i}" class="fruit-meaning">${f.meaning}</p>
                </div>
              `).join("")}
            </div>
          </div>
          <div id="narration" ${fieldOnly?"hidden":""}>
            <p id="meaning">Created potential energy.</p>
          </div>
          <canvas id="mi-overlay" aria-hidden="true"></canvas>
          <span id="relay" aria-hidden="true">合</span>
        </div>
        <div id="toolbar" ${fieldOnly?"hidden":""}>
          <div id="language" role="group">
            <button id="lang-en" class="am-control" type="button"
              lang="en" aria-label="English">EN</button>
            <button id="lang-ja" class="am-control" type="button"
              lang="ja" aria-label="日本語">日本語</button>
          </div>
          <div id="playback" role="group" ${controls?"":"hidden"}>
            <button id="back" class="am-control"
              type="button">${icons.back}</button>
            <button id="pause" class="am-control"
              type="button">${icons.pause}</button>
          </div>
        </div>
      </div></div>
    </section>
  `;

  const refs=Object.fromEntries(
    Array.from(root.querySelectorAll("[id]"),el=>[el.id,el])
  );

  const $=id=>refs[id]||root.getElementById(id);

  const cv=$("field"),overlay=$("mi-overlay");
  const c=cv.getContext("2d"),oc=overlay.getContext("2d");

  if(!c||!oc){
    $("meaning").textContent=tr(
      "Canvas is unavailable in this browser.",
      "このブラウザーではアニメーションを表示できません。"
    );
    $("playback").hidden=true;
    $("language").hidden=true;
    return ()=>root.replaceChildren();
  }

  const assets=getSharedAssets();
  const jp=$("jp"),heading=$("heading"),meaning=$("meaning");
  const relay=$("relay"),scene=$("scene");
  const pause=$("pause"),back=$("back");
  const single=$("single"),pairBlock=$("pair");
  const annotation=$("annotation");
  const pillarLabel=$("pillar-label"),bridgeLabel=$("bridge-label");
  const mount=$("art-mount"),folio=$("folio");

  const fruitRefs=[0,1].map(i=>({
    jp:$("fruit-jp-"+i),
    mi:$("mi-"+i),
    en:$("fruit-en-"+i),
    meaning:$("fruit-meaning-"+i)
  }));

  let W=340,H=440,DPR=1;
  let overlayW=340,overlayH=440;
  let artScale=1,titleSize=43;
  let qualityIndex=mobile?1:2;
  let focus=attention(OPENING_OFFSET);
  let clock=reduced.matches?81:start;

  let frame=0,previous=0,nextDrawAt=0;
  let disposed=false,overlayDirty=false;
  let paused=reduced.matches||host.getAttribute("autoplay")==="false";
  let visible=!fullViewportStart&&typeof IntersectionObserver==="undefined";
  let viewportStarted=false,visibilityFrame=0;

  let drawCost=0,frameCost=0,sampleCount=0;
  let lastQualityChange=0,miTargets=null,transformRefs=null;

  /* CACHED DOM UPDATES */

  const styleCache=new WeakMap();

  function put(el,key,value){
    if(!el)return;
    value=String(value);

    let cache=styleCache.get(el);

    if(!cache){
      cache={};
      styleCache.set(el,cache);
    }

    if(cache[key]===value)return;

    cache[key]=value;
    el.style[key]=value;
  }

  function setText(el,value){
    if(el.textContent!==value)el.textContent=value;
  }

  function setHidden(el,value){
    if(el.hidden!==value)el.hidden=value;
  }

  function setAttribute(el,key,value){
    value=String(value);
    if(el.getAttribute(key)!==value)el.setAttribute(key,value);
  }

  function invalidateGeometry(){
    miTargets=null;
  }

  /* PARTICLES */

  const stars=Array.from({length:70},(_,i)=>({
    a:i*2.399963,u:random(i+400),
    v:.02+random(i+500)*.04
  }));

  const seeds=Array.from({length:144},(_,i)=>({
    a:i*2.399963,p:random(i+800),
    v:.035+random(i+900)*.05,
    size:.7+random(i+950),depth:random(i+980)
  }));

  const MI_PARTICLES=Array.from({length:24},(_,i)=>({
    side:i%2,
    birth:58.7+Math.floor(i/2)*.35+random(i+1400)*.08,
    depart:65.8+Math.floor(i/2)*.36+random(i+1450)*.10,
    duration:1.8+random(i+1500)*.7,
    angle:i*2.399963+random(i+1600)*.18,
    radius:.85+random(i+1700)*1.15,
    bend:(random(i+1800)-.5)*.16,
    size:12+random(i+1900)*7
  }));

  /* DRAWING PRIMITIVES */

  function imageAt(ctx,img,x,y,r,opacity){
    if(opacity<=.001||r<=.001)return;

    const oldAlpha=ctx.globalAlpha;
    ctx.globalAlpha=clamp(opacity);
    ctx.drawImage(img,x-r,y-r,r*2,r*2);
    ctx.globalAlpha=oldAlpha;
  }

  function wash(x,y,r,kind,opacity,variant=0){
    if(r<.1||opacity<=.001)return;
    imageAt(c,assets.stamps[kind][variant%3],x,y,r,opacity);
  }

  function dot(x,y,r,color,opacity){
    if(opacity<=.001)return;

    c.globalAlpha=clamp(opacity);
    c.fillStyle=color;
    c.beginPath();
    c.ellipse(x,y,Math.max(.1,r),Math.max(.1,r*.75),.45,0,TAU);
    c.fill();
    c.globalAlpha=1;
  }

  function paintHalo(x,y,r,opacity){
    imageAt(c,assets.whiteHalo,x,y,r,opacity);
  }

  function radiantDot(x,y,r,opacity,ctx=c){
    imageAt(ctx,assets.radiant,x,y,r*3,opacity);
  }

  function illuminate(x,y,r,kind,opacity,ctx=c){
    imageAt(ctx,assets.lights[kind]||assets.lights.gold,x,y,r,opacity);
  }

  function glyph(value,x,y,size,color,opacity=1,
    font=BRUSH,emphasis=0,kind="gold",ctx=c){

    if(opacity<=.001||size<=.001)return;

    const entry=cachedGlyph(value,font,color,kind);
    const scale=size/GLYPH_SIZE;
    const oldAlpha=ctx.globalAlpha;

    function drawSprite(sprite,alpha){
      if(alpha<=.001)return;

      const w=sprite.width*scale,h=sprite.height*scale;
      ctx.globalAlpha=clamp(alpha);
      ctx.drawImage(sprite.canvas,x-w/2,y-h/2,w,h);
    }

    drawSprite(entry.light,opacity*clamp(emphasis)*.90);
    drawSprite(entry.normal,opacity);

    ctx.globalAlpha=oldAlpha;
  }

  /* SUSTAINED TEXT ILLUMINATION
     Bright lettering, restrained glow and delicate definition.
  */

  function textLight(el,kind="gold",emphasis=0,options={}){
    if(!el)return;

    const e=quantize(emphasis);
    const p=LIGHT.pigments[kind]||LIGHT.pigments.gold;
    const base=options.base||(kind==="shu"?"#f78a74":"#f8d486");
    const peak=options.peak||(kind==="shu"?"#ffd5bd":"#fffdf0");
    const small=!!options.small;
    const definition=options.definition!==false;

    const stroke=definition
      ?(small?.18:.38)+(small?.04:.12)*e:0;

    put(el,"color",mixColor(base,peak,e));
    put(el,"webkitTextStroke",`${round(stroke)}px ${p.outline}`);
    put(el,"paintOrder","stroke fill");

    const shadows=[];

    if(definition)shadows.push(`0 .3px .6px ${p.shadow}`);

    if(e>.001){
      if(small){
        shadows.push(
          `0 0 ${round(1.5+2.2*e)}px rgba(255,247,220,${round(.65*e)})`,
          `0 0 ${round(4+3*e)}px rgba(255,224,148,${round(.30*e)})`
        );
      }else{
        shadows.push(
          `0 0 ${round(2+4*e)}px ${p.glow}`,
          `0 0 ${round(5+8*e)}px rgba(255,232,166,${round(.50*e)})`
        );
      }
    }

    put(el,"textShadow",shadows.length?shadows.join(","):"none");
  }

  /* BACKGROUND */

  function drawBackground(X,Y,t){
    c.globalCompositeOperation="source-over";
    const extent=Math.hypot(W,H)*.67;

    for(const p of stars){
      const u=((p.u-t*p.v)%1+1)%1;
      const r=extent*Math.pow(u,1.6);

      dot(X+r*Math.cos(p.a),Y+r*Math.sin(p.a),
        .35+u*.85,"#80725d",Math.sin(u*Math.PI)*.20);
    }
  }

  /* GOLDEN BRIDGE AND HEAVENLY PILLAR */

  function drawAxis(X,entrance,pillar=0){
    if(entrance<=.001)return;

    const top=46,bottom=H-46;
    const length=(bottom-top)*entrance;
    const e=focus.axis;

    c.save();
    c.lineCap="butt";

    if(e>.001){
      const half=16+15*e;
      c.globalAlpha=e;
      c.drawImage(assets.pillarLight,X-half,top,half*2,length);
    }

    if(pillar>.001){
      const half=3+9*pillar;
      c.globalAlpha=pillar;
      c.drawImage(assets.pillar,X-half,top,half*2,length);
    }

    c.globalAlpha=1;
    c.beginPath();
    c.moveTo(X,top);
    c.lineTo(X,top+length);

    c.strokeStyle="rgba(228,180.5,66,.48)";
    c.lineWidth=4+2*pillar+2*e;
    c.stroke();

    c.strokeStyle=GOLD.core;
    c.lineWidth=1.2+.6*pillar+1.3*e;
    c.stroke();

    if(e>.001){
      c.strokeStyle=`rgba(255,255,242,${.90*e})`;
      c.lineWidth=.75+e;
      c.stroke();
    }

    c.restore();

    for(const y of [top,bottom]){
      illuminate(X,y,27+12*e,"gold",.80*entrance*e);
      wash(X,y,15,"gold",.35*entrance);
      radiantDot(X,y,2.3+1.6*e,entrance);
    }
  }

  function drawAxisLettering(X,entrance){
    if(entrance<=.001)return;

    const e=focus.axisLetters;

    for(const [value,y,size,font,weight] of [
      ["天",16,21,BRUSH,1],
      ["地",H-13,21,BRUSH,1],
      ...(language==="en"?[
        ["HEAVEN",30,10,SERIF,.85],
        ["EARTH",H-28,10,SERIF,.85]
      ]:[])
    ]){
      glyph(value,X,y,size,GOLD.text,entrance,font,0,"gold");

      if(e>.001){
        glyph(value,X,y,size,GOLD.light,entrance*e,font,e*weight,"gold");
      }
    }
  }

  /* ORGANIC RADIATION */

  function ringPath(X,Y,r,variant){
    const points=RING_POINTS[variant%4];
    c.beginPath();

    for(let j=0;j<points.length;j++){
      const p=points[j];
      const x=X+r*p[0],y=Y+r*p[1];
      if(j===0)c.moveTo(x,y);
      else c.lineTo(x,y);
    }

    c.closePath();
  }

  function pearlRing(X,Y,R,u,k,opacity){
    const radius=R*(1.95+u*1.16);
    const fade=Math.sin(Math.PI*u)*STYLE.radiation*opacity;

    if(fade<=.001)return;

    const e=focus.rings;

    c.save();
    ringPath(X,Y,radius,k);

    c.strokeStyle=`rgba(129,119,102,${fade*.45})`;
    c.lineWidth=5;
    c.stroke();

    c.strokeStyle=`rgba(255,241,181,${clamp(fade*(1.7+1.2*e))})`;
    c.lineWidth=1.2+.65*e;
    c.stroke();

    c.restore();
  }

  function sphereRadius(R,growth){
    return R*(.15+(STYLE.sphereFinalRadius-.15)*growth);
  }

  function drawGoldenSphere(X,Y,R,growth,opacity,t,formation=1){
    if(opacity<=.001||formation<=.001)return;

    const radius=sphereRadius(R,growth)*
      (.99+.01*Math.sin(t*.7))*formation;

    const transparency=1-.88*smooth(growth*2);
    const e=focus.seed*growth;

    if(e>.001){
      c.save();
      ringPath(X,Y,radius,3);

      c.strokeStyle=`rgba(255,223,132,${.16*e*opacity})`;
      c.lineWidth=12+6*e;
      c.stroke();

      c.strokeStyle=`rgba(255,223,132,${.26*e*opacity})`;
      c.lineWidth=5+4*e;
      c.stroke();

      c.restore();
    }

    wash(X,Y,radius*1.28,"gold",(.22+growth*.14)*opacity,1);
    wash(X,Y,radius,"gold",(.72*transparency+growth*.14)*opacity);

    if(growth>.001){
      c.save();
      ringPath(X,Y,radius,3);

      c.strokeStyle=`rgba(228,180.5,66,${.24*growth*opacity})`;
      c.lineWidth=3;
      c.stroke();

      c.strokeStyle=`rgba(255,241,181,${(.55+.25*e)*growth*opacity})`;
      c.lineWidth=.9+.65*e;
      c.stroke();

      c.restore();
    }

    wash(X,Y,Math.max(R*.2,radius*.65),"gold",.16*growth*opacity,2);
  }

  /* GOLDEN FRUITION */

  function drawFruit(X,Y,R,growth,opacity,t){
    if(opacity<=.001)return;

    const e=focus.fruit;

    for(let i=0;i<seeds.length;i++){
      const p=seeds[i];
      const extra=i<46?1:smooth(growth*2-(i-46)/(seeds.length-46));

      if(extra<=.001)continue;

      const u=(t*p.v+p.p)%1;
      const a=p.a+u*.65+t*.02;
      const r=R*(.13+u*(2.4+growth*.65));
      const x=X+r*Math.cos(a);
      const y=Y+r*Math.sin(a)*(.88+p.depth*.12);
      const f=Math.pow(Math.sin(u*Math.PI),.8)*opacity*extra;

      if(f<=.001)continue;

      illuminate(x,y,(3.5+p.size*2.1)*(1+.6*e),"gold",f*e*.65);
      wash(x,y,3+p.size*1.6,"gold",f*.23,i%3);
      radiantDot(x,y,p.size*(.775+u*.525)*(1+.48*e),f*(.84+.16*e));

      if(e>.001)dot(x,y,p.size*.52,GOLD.light,f*e*.86);
    }
  }

  /* MI STREAM GEOMETRY */

  function getMiTargets(X,s){
    if(fieldOnly||s<65){
      return [0,1].map(side=>({
        x:X+(side?1:-1)*W*.19,y:H*.87
      }));
    }

    if(miTargets)return miTargets;

    const rect=scene.getBoundingClientRect();

    miTargets=fruitRefs.map(f=>{
      const a=f.mi.getBoundingClientRect();
      return {
        x:(a.left-rect.left+a.width/2)/artScale,
        y:(a.top-rect.top+a.height/2)/artScale
      };
    });

    return miTargets;
  }

  function paintSeed(x,y,r,a){
    if(a<=.001)return;

    const e=focus.seed;
    r*=1+.12*e;

    illuminate(x,y,r*(3.6+1.2*e),"gold",a*e*.95,oc);
    imageAt(oc,assets.seedGlow,x,y,r*3,a);

    oc.save();
    oc.globalAlpha=a;

    oc.beginPath();
    oc.ellipse(x,y,r,r*.75,0,0,TAU);
    oc.fillStyle=GOLD.core;
    oc.fill();

    oc.strokeStyle="rgba(138,100,27,.28)";
    oc.lineWidth=.55;
    oc.stroke();

    if(e>.001){
      oc.beginPath();
      oc.ellipse(x-r*.12,y-r*.10,r*.40,r*.29,0,0,TAU);
      oc.fillStyle=`rgba(255,255,247,${.78*e})`;
      oc.fill();
    }

    oc.restore();
  }

  function clearOverlay(){
    if(!overlayDirty)return;
    oc.clearRect(0,0,overlayW,overlayH);
    overlayDirty=false;
  }

  function drawMiFruitionFeeds(X,Y,s){
    clearOverlay();
    if(s<58.7)return;

    overlayDirty=true;

    if(s>=75){
      const a=progress(s,75,75.35)*
        (1-progress(s,76.5,79.4));

      paintSeed(X,Y,8+3*progress(s,75,76.5),a);
      return;
    }

    const R=Math.min(W*.165,H*.174);
    const targets=getMiTargets(X,s);
    const received=[0,0],impact=[0,0];

    for(const p of MI_PARTICLES){
      if(s<p.birth)continue;

      const end=p.depart+p.duration;

      if(s>=end){
        received[p.side]++;
        impact[p.side]=Math.max(impact[p.side],
          1-progress(s,end,end+.45));
        continue;
      }

      const q=progress(Math.min(s,p.depart),p.birth,p.depart);
      const angle=p.angle+q*.8;
      const x0=X+R*p.radius*q*Math.cos(angle);
      const y0=Y+R*p.radius*q*Math.sin(angle)*.86;
      const u=progress(s,p.depart,end),v=1-u;
      const target=targets[p.side];

      const cx=lerp(x0,target.x,.55)+
        (p.side?1:-1)*W*(.08+p.bend);
      const cy=lerp(y0,target.y,.48)-H*.04;

      const x=v*v*x0+2*v*u*cx+u*u*target.x;
      const y=v*v*y0+2*v*u*cy+u*u*target.y;

      const age=s-p.birth;
      const born=progress(age,0,.28);
      const resolve=progress(age,.25,.85);
      const fade=born*(1-progress(s,end-.14,end));
      const size=p.size*(1+.08*Math.sin(u*TAU));
      const e=focus.mi;

      radiantDot(x,y,2.2*(1+.40*e),fade*(1-resolve),oc);
      illuminate(x,y,size*.82,"gold",fade*resolve*e*.42,oc);

      glyph("実",x,y,size,GOLD.text,.92*fade*resolve,
        BRUSH,0,"gold",oc);

      glyph("実",x,y,size,GOLD.light,.92*fade*resolve*e,
        BRUSH,e,"gold",oc);
    }

    if(s>=65&&!fieldOnly){
      for(let side=0;side<2;side++){
        const q=received[side]/12;

        const reception=clamp(
          focus.pair+.20*q+.65*impact[side]
        );

        textLight(fruitRefs[side].mi,"gold",reception,{
          base:"#f2d07f",peak:"#fffef1"
        });
      }
    }

    if(s>=73&&s<75){
      const u=progress(s,73.25,74.85);

      for(const [side,target] of targets.entries()){
        const x=lerp(target.x,X,u)+
          (side?1:-1)*W*.09*Math.sin(Math.PI*u);
        const y=lerp(target.y,Y,u);
        const r=6+3*Math.sin(Math.PI*u);
        const a=progress(s,73,73.25)*(1-progress(s,74.85,75));

        paintSeed(x,y,r,a);
      }
    }
  }

  /* LIVING THREEFOLD FIELD */

  function drawLivingField({
    X,Y,t,join=1,harmony=1,generativity=1,
    nucleus=generativity,axis=1,growth=0,
    fruitGrowth=growth,trans=null,third=0
  }){
    const pillar=trans?trans.pillar:axis;
    const aiPresence=trans?trans.aiPresence:third;

    const R=Math.min(W*.165,H*.174);
    const angle=t*.58;
    const tilt=1.13+.08*Math.sin(t*.05)-.14*pillar;
    const depth=lerp(520,420,harmony);
    const orbit=R*(1.6-.6*harmony);
    const sinTilt=Math.sin(tilt),cosTilt=Math.cos(tilt);

    function project(a,r=orbit){
      const sn=Math.sin(a),cs=Math.cos(a);
      const z=r*sn*cosTilt;
      const scale=depth/(depth-z);

      return {
        x:X+r*cs*scale,
        y:Y+r*sn*sinTilt*scale,
        z,s:scale
      };
    }

    if(growth>.001)drawGoldenSphere(X,Y,R,growth,nucleus,t);

    if(harmony>.001){
      for(let k=0;k<3;k++){
        pearlRing(X,Y,R*(1+growth*.14),(t*.045+k/3)%1,k,harmony);
      }
    }

    drawAxis(X,axis,pillar);

    const phases=[
      Math.PI/6*third,
      Math.PI-Math.PI/6*third,
      Math.PI*1.5
    ];

    const colors=["white","indigo","shu"];

    /* Organic orbital trails.
       The lowest quality profile uses fewer samples.
    */

    const count=QUALITY[qualityIndex].trails;
    const samples=trailGeometry(count);
    const density=76/count;

    if(join>.001){
      for(let i=0;i<3;i++){
        const strength=i===2?third:1;
        if(strength<=.001)continue;

        const radius=i===2?orbit*third:orbit;
        const trailFocus=i===2?focus.ai*.35:focus.relationship;
        const currentColor=i===0?"#fff9e7":
          i===1?"#b8d8f5":"#ffd5b5";

        for(const sample of samples){
          const {j,u}=sample;
          const rr=radius+R*sample.spread*(i===2?third:1);

          const p=project(
            angle+phases[i]-u*Math.PI*(1-third/3)*STYLE.trails,
            rr
          );

          const size=R*sample.size;
          const f=sample.fade*STYLE.trails*join*strength*density;

          if(trailFocus>.001&&j%3===0){
            illuminate(p.x,p.y,size*(1.15+.38*trailFocus),
              colors[i],f*trailFocus*.24);
          }

          wash(p.x,p.y,size*1.3,colors[i],f*.135,j%3);

          if(j%2===0){
            wash(p.x,p.y,size*.65,colors[i],f*.05,(j+1)%3);
          }

          if(i!==2&&generativity>0){
            wash(p.x,p.y,size*.85,"gold",f*generativity*.032,j%3);
          }

          if(trailFocus>.001&&j%4===0){
            dot(p.x,p.y,Math.max(.35,size*.08),
              currentColor,f*trailFocus*.34);
          }
        }
      }
    }

    /* Independent pigment spheres */

    const pair=[];

    for(let i=0;i<3;i++){
      if(i===2&&aiPresence<=.001)continue;

      const p=project(angle+phases[i],i===2?orbit*third:orbit);

      if(i===2){
        pair.push({...p,i,strength:aiPresence});
        continue;
      }

      const fx=X+(i?1:-1)*R*1.2+Math.sin(t*.2+i)*8;
      const fy=Y+(i?-1:1)*R*.8+Math.cos(t*.2+i)*8;

      pair.push({
        x:fx+(p.x-fx)*join,
        y:fy+(p.y-fy)*join,
        z:p.z*join,
        s:1+(p.s-1)*join,
        i,strength:1
      });
    }

    pair.sort((a,b)=>{
      if(third<.2&&a.i===2)return 1;
      if(third<.2&&b.i===2)return -1;
      return a.z-b.z;
    });

    for(const p of pair){
      const r=R*p.s,kind=colors[p.i],f=p.strength;

      const e=p.i===2
        ?Math.max(focus.ai,.85*focus.relay)
        :Math.max(focus.ki,.72*focus.relationship);

      if(!fieldOnly)paintHalo(p.x,p.y,r*1.46,.23*f);

      illuminate(p.x,p.y,r*(1.85+.45*e),kind,f*e*.82);

      /* Preserve resting pigment luminosity. */
      wash(p.x,p.y,r*1.25,kind,.66*f,p.i);
      wash(p.x,p.y,r*.84,kind,.61*f,(p.i+1)%3);

      if(p.i!==2)wash(p.x,p.y,r*1.05,"gold",generativity*.12);

      if(e>.001){
        wash(p.x,p.y,r*.76,kind,f*e*.18,(p.i+2)%3);
      }

      /* Independent kanji definition. */
      glyph(
        p.i===2?"合":"気",
        p.x,p.y+r*.04,r*.76,
        p.i===1?"#fbf4e6":p.i===2?"#ffe6cc":"#1c3249",
        f,BRUSH,e,kind
      );
    }

    /* Golden nucleus */

    if(nucleus>.001){
      const e=Math.max(focus.nucleus,focus.seed);

      illuminate(X,Y,R*.92,"gold",.64*e*nucleus);

      if(!fieldOnly)paintHalo(X,Y,R*1.1,.12*e*nucleus);

      wash(X,Y,R*.72,"gold",(.38+growth*.12)*nucleus,1);
      wash(X,Y,R*2.15,"gold",
        generativity*.08*(.96+.04*Math.sin(t*.23)),2);
      wash(X,Y,R*.36,"gold",.76*nucleus*(1-growth*.5));
      wash(X,Y,R*.19,"white",.62*nucleus*(1-growth*.65));

      if(growth<=.001){
        drawGoldenSphere(X,Y,R,0,nucleus,t,trans?trans.nucleus:1);
      }
    }

    if(generativity>.001){
      drawFruit(X,Y,R,fruitGrowth,generativity,t);
    }

    if(trans){
      wash(X,Y,R*1.15,"gold",trans.centerPulse*.45,2);
      wash(X,Y,R*.4,"white",trans.centerPulse*.65);
      wash(X,Y,R*.8,"gold",trans.releasePulse*.3,1);
    }

    drawAxisLettering(X,axis);
  }

  /* NARRATIVE CONTROLLER */

  function fitTitle(text){
    titleSize=Math.min(
      46,Math.max(19,W*.12),
      Math.max(19,(W-12)/Math.max(1,Array.from(text).length))
    );

    put(jp,"fontSize",`${titleSize}px`);
  }

  function reveal(el,age,brush=false){
    const p=reduced.matches?1:progress(age,0,brush?1.1:.85);
    put(el,"opacity",round(.45+.55*p));
  }

  function showSingle(){
    if(single.hidden){
      setHidden(single,false);
      setHidden(pairBlock,true);
      invalidateGeometry();
    }
  }

  function showPair(s){
    if(fieldOnly)return;

    if(pairBlock.hidden){
      setHidden(single,true);
      setHidden(pairBlock,false);
      invalidateGeometry();
    }

    reveal(pairBlock,s-65,true);

    /* Both titles and explanations remain luminous. */
    for(const f of fruitRefs){
      textLight(f.jp,"gold",focus.pair,{
        base:"#f2d07f",peak:"#fffdf0"
      });

      textLight(f.en,"gold",focus.pair,{
        base:"#f8d890",peak:"#fffdf0",small:true
      });

      textLight(f.meaning,"gold",focus.pair,{
        base:"#faf1df",peak:"#fffef5",
        small:true,definition:false
      });
    }
  }

  function updateText(s){
    const cap=CAPTIONS[indexAt(CAPTIONS,s)];
    const stage=TIMELINE[indexAt(TIMELINE,s)];

    if(!fieldOnly){
      setText(heading,stage.heading);
      setText(meaning,tr(cap.meaning,cap.ja));
      setHidden(heading,language==="ja");

      reveal(heading,stage.start===OPENING_OFFSET?1:s-stage.start);
      reveal(meaning,cap.start===OPENING_OFFSET?1:s-cap.start);

      /* Active title and narration independently illuminated. */

      textLight(heading,"gold",focus.title,{
        base:"#f8d890",peak:"#fffdf0",small:true
      });

      textLight(meaning,"gold",focus.narration,{
        base:"#faf1df",peak:"#fffef5",
        small:true,definition:false
      });
    }

    /* Explanatory labels hold until the section boundary. */

    const axisAlpha=progress(s,18,19)*
      (1-progress(s,30,30+LIGHT.handoff));

    put(pillarLabel,"opacity",round(axisAlpha));
    put(bridgeLabel,"opacity",round(axisAlpha));

    if(axisAlpha>.001){
      for(const el of [pillarLabel,bridgeLabel]){
        textLight(el,"gold",focus.axisLabels,{
          base:"#f4d384",peak:"#fffef1",small:true
        });
      }
    }

    /* Mi annotation remains luminous until fruition concludes. */

    const miAlpha=progress(s,58,59)*
      (1-progress(s,75,75+LIGHT.handoff));

    setText(annotation,miAlpha>.001?tr("実 — MI · FRUIT","実"):"");
    put(annotation,"opacity",round(miAlpha));

    if(miAlpha>.001){
      textLight(annotation,"gold",focus.annotation,{
        base:"#f4d384",peak:"#fffef1",small:true
      });
    }
  }

  /* PRINCIPAL JAPANESE TITLE */

  function title(s){
    if(fieldOnly)return;

    const stage=TIMELINE[indexAt(TIMELINE,s)];

    showSingle();

    if(jp.dataset.key!==stage.jp){
      jp.textContent=stage.jp;
      jp.dataset.key=stage.jp;
      transformRefs=null;
      invalidateGeometry();
    }

    fitTitle(s>=10&&s<65?"合気産び":stage.jp);
    reveal(jp,stage.start===OPENING_OFFSET?1:s-stage.start,true);

    const e=s>=75?Math.max(focus.title,focus.seed):focus.title;

    textLight(jp,"gold",e,{
      base:"#f8d486",peak:"#fffdf0"
    });
  }

  /* MU TRANSFORMATION
     Retain the illumination of preceding characters.
  */

  function transformTitle(trans,s){
    if(fieldOnly)return;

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

      transformRefs={
        ai:root.getElementById("ai"),
        ki:root.getElementById("ki"),
        mu:root.getElementById("mu"),
        old:root.getElementById("old"),
        next:root.getElementById("new"),
        bi:root.getElementById("bi")
      };
    }

    const {ai,ki,mu,old,next,bi}=transformRefs;

    put(jp,"opacity",1);
    put(jp,"webkitTextStroke","0");
    put(jp,"textShadow","none");

    fitTitle("合気産び");

    put(ai,"width",`${round(trans.slot)}em`);
    put(ai,"opacity",round(trans.landing));

    put(ai,"transform",reduced.matches?"none":
      `scale(${round(1+.16*pulse(s,39.1,41))})`);

    const accent=reduced.matches?0:trans.muFocus;
    const size=1+.60*accent;

    put(mu,"width",`${round(size)}em`);
    put(old,"transform",`scale(${round(size)})`);
    put(next,"transform",`scale(${round(size)})`);

    /* Genuine transformation fades, not attention dimming. */
    put(old,"opacity",round(trans.oldOpacity));
    put(next,"opacity",round(trans.newOpacity));

    put(ki,"opacity",1);
    put(bi,"opacity",1);

    const titleBase=Math.max(.75,focus.title*.90);

    textLight(ai,"shu",
      Math.max(titleBase,focus.relay,focus.landedAi),{
        base:"#f78a74",peak:"#ffd5bd"
      });

    textLight(ki,"gold",Math.max(titleBase,focus.kiTitle),{
      base:"#f8d486",peak:"#fffef1"
    });

    const muLight=Math.max(titleBase,focus.mu,focus.generatedTitle);

    textLight(old,"gold",muLight,{
      base:"#f8d486",peak:"#fffef1"
    });

    textLight(next,"gold",muLight,{
      base:"#f8d486",peak:"#fffef1"
    });

    textLight(bi,"gold",titleBase,{
      base:"#f8d486",peak:"#fffdf0"
    });

    /* Measure only during the brief moving relay.
       Its destination changes as the title opens a new slot.
    */

    if(trans.relayOpacity>.001){
      const a=ai.getBoundingClientRect();
      const rect=scene.getBoundingClientRect();

      const targetX=(a.left-rect.left+a.width/2)/artScale;
      const targetY=(a.top-rect.top+a.height/2)/artScale;

      const x=lerp(W/2,targetX,smooth((trans.relay-.42)/.58));
      const y=lerp(H*.48,targetY,trans.relay);

      put(relay,"fontSize",
        `${round(lerp(Math.min(43,W*.12),titleSize,trans.relay))}px`);

      put(relay,"opacity",round(trans.relayOpacity));

      textLight(relay,"shu",Math.max(.85,focus.relay),{
        base:"#f78a74",peak:"#fff1df"
      });

      put(relay,"transform",
        `translate(${round(x)}px,${round(y)}px) translate(-50%,-50%)`);
    }
  }

  /* MAIN RENDER */

  function updateControls(s){
    const label=paused
      ?tr("Resume animation","再生")
      :tr("Pause animation","一時停止");

    const icon=paused?icons.play:icons.pause;

    if(pause.dataset.icon!==icon){
      pause.innerHTML=icon;
      pause.dataset.icon=icon;
    }

    setAttribute(pause,"aria-label",label);
    setAttribute(pause,"title",label);

    const disabled=indexAt(CAPTIONS,s)===0;
    if(back.disabled!==disabled)back.disabled=disabled;

    const backLabel=tr("Previous narrative event","前の場面へ");
    setAttribute(back,"aria-label",backLabel);
    setAttribute(back,"title",backLabel);
  }

  function draw(){
    if(disposed)return;

    const s=clock,t=motionTime(s);
    const X=W/2,Y=H*.48;

    focus=attention(s);

    updateText(s);
    put(relay,"opacity",0);

    const exit=reduced.matches?1:1-progress(s,82,84);

    put(cv,"opacity",round(exit));
    put(overlay,"opacity",round(exit));

    c.clearRect(0,0,W,H);
    drawBackground(X,Y,t);

    if(s<18){
      drawLivingField({
        X,Y,t,join:progress(s,10.8,15.8),
        harmony:0,generativity:0,axis:0
      });
      title(s);

    }else if(s<56){
      const trans=transformation(s);

      drawLivingField({
        X,Y,t,join:1,harmony:trans.harmony,
        nucleus:trans.nucleus,generativity:trans.generativity,
        axis:trans.axis,third:trans.third,trans
      });

      if(s<35)title(s);
      else transformTitle(trans,s);

    }else{
      const growth=progress(s,76.2,79.4);
      const fruitGrowth=.75*progress(s,65.8,73)+.25*growth;

      drawLivingField({
        X,Y,t,join:1,harmony:1,
        generativity:progress(s,56,63.8),
        nucleus:1,axis:1,third:1,growth,fruitGrowth
      });

      if(s>=65&&s<75)showPair(s);
      else title(s);
    }

    drawMiFruitionFeeds(X,Y,s);
    updateControls(s);
  }

  /* RESPONSIVE AND ADAPTIVE CANVAS */

  function resize(redraw=true){
    if(disposed)return;

    const scale=fieldOnly?1:(mount.clientWidth||360)/360;

    if(artScale!==scale){
      artScale=scale;
      folio.style.setProperty("--art-scale",String(artScale));
      invalidateGeometry();
    }

    const w=cv.clientWidth||host.clientWidth||340;
    const h=cv.clientHeight||350;

    const d=Math.max(1,Math.min(
      QUALITY[qualityIndex].dpr,
      Math.min(window.devicePixelRatio||1,2)*artScale
    ));

    const ow=Math.max(1,scene.clientWidth);
    const oh=Math.max(1,scene.clientHeight);

    const cw=Math.round(w*d),ch=Math.round(h*d);
    const ocw=Math.round(ow*d),och=Math.round(oh*d);

    const changed=
      W!==w||H!==h||DPR!==d||
      cv.width!==cw||cv.height!==ch||
      overlay.width!==ocw||overlay.height!==och;

    if(!changed)return;

    W=w;H=h;DPR=d;
    overlayW=ow;overlayH=oh;

    cv.width=cw;
    cv.height=ch;
    c.setTransform(d,0,0,d,0,0);

    overlay.width=ocw;
    overlay.height=och;
    oc.setTransform(d,0,0,d,0,0);

    overlayDirty=false;
    invalidateGeometry();

    if(redraw)draw();
  }

  /* FRAME PACING
     Narrative time is independent of rendering frame rate.
  */

  function canAnimate(){
    return !disposed&&!paused&&visible&&!document.hidden;
  }

  function stop(){
    if(frame)cancelAnimationFrame(frame);

    frame=0;
    previous=0;
    nextDrawAt=0;

    drawCost=0;
    frameCost=0;
    sampleCount=0;
  }

  function schedule(){
    if(!frame&&canAnimate())frame=requestAnimationFrame(tick);
  }

  function updatePlayback(){
    if(canAnimate())schedule();
    else stop();
  }

  function adjustQuality(now){
    if(sampleCount<40||now-lastQualityChange<5000)return;

    const budget=1000/QUALITY[qualityIndex].fps;

    const overloaded=
      drawCost>budget*.72||
      frameCost>30;

    const comfortable=
      drawCost<8&&frameCost<20;

    let next=qualityIndex;

    if(overloaded&&qualityIndex>0){
      next--;
    }else if(
      comfortable&&
      qualityIndex<(mobile?1:2)&&
      now-lastQualityChange>12000
    ){
      next++;
    }

    if(next!==qualityIndex){
      qualityIndex=next;
      lastQualityChange=now;
      sampleCount=0;
      drawCost=0;
      frameCost=0;
      nextDrawAt=0;

      resize(false);
    }
  }

  function tick(now){
    frame=0;

    if(!canAnimate()){
      previous=0;
      return;
    }

    const elapsed=previous?Math.max(0,now-previous):0;
    previous=now;

    clock+=elapsed/1000;

    if(clock>=CORE_DURATION){
      clock=OPENING_OFFSET+
        (clock-OPENING_OFFSET)%PLAY_DURATION;

      invalidateGeometry();
    }

    if(elapsed>0){
      frameCost=frameCost
        ?frameCost*.92+elapsed*.08
        :elapsed;
    }

    const interval=1000/QUALITY[qualityIndex].fps;

    if(!nextDrawAt||now+1>=nextDrawAt){
      const begin=performance.now();

      draw();

      const cost=performance.now()-begin;

      drawCost=sampleCount
        ?drawCost*.92+cost*.08
        :cost;

      sampleCount++;

      nextDrawAt=nextDrawAt
        ?nextDrawAt+interval
        :now+interval;

      if(nextDrawAt<now-interval){
        nextDrawAt=now+interval;
      }

      adjustQuality(now);
    }

    schedule();
  }

  /* BILINGUAL LANGUAGE CONTROLLER */

  function applyLanguage(){
    $("shell").lang=language;

    $("folio-head").querySelector(".work-sub").textContent=tr(
      "The Generative Birth of Seito-ryū",
      "合気産びによる聖都流の誕生"
    );

    setAttribute($("language"),"aria-label",tr("Language","言語"));
    setAttribute($("playback"),"aria-label",tr("Playback controls","再生操作"));
    setAttribute($("lang-en"),"aria-pressed",language==="en");
    setAttribute($("lang-ja"),"aria-pressed",language==="ja");

    setText(pillarLabel,tr("THE HEAVENLY PILLAR","天之御柱"));
    setText(bridgeLabel,tr("THE GOLDEN BRIDGE","黄金の橋"));

    setAttribute(cv,"aria-label",tr(
      "White and indigo ink enter relationship. The Golden Bridge and Heavenly Pillar appear together. Vermilion Ai emerges at the centre. The fruits of the two Mi musubis unite to form the seed of Seito.",
      "白と藍の気が結び合い、天之御柱と黄金の橋が現れる。中心に朱色の合が生まれ、二つの実りが一つとなって聖都の種となる。"
    ));

    for(let i=0;i<FRUITS.length;i++){
      setHidden(fruitRefs[i].en,language==="ja");
      setText(fruitRefs[i].meaning,tr(FRUITS[i].meaning,FRUITS[i].ja));
    }

    invalidateGeometry();
  }

  function changeLanguage(next){
    if(language===next)return;

    language=next;

    try{
      localStorage.setItem(LANG_KEY,language);
    }catch{}

    applyLanguage();
    draw();
  }

  $("lang-en").onclick=()=>changeLanguage("en");
  $("lang-ja").onclick=()=>changeLanguage("ja");

  back.onclick=()=>{
    const i=indexAt(CAPTIONS,clock);
    if(i===0)return;

    clock=CAPTIONS[i-1].start;

    previous=0;
    nextDrawAt=0;

    invalidateGeometry();
    draw();
    updatePlayback();
  };

  pause.onclick=()=>{
    paused=!paused;
    previous=0;
    nextDrawAt=0;

    draw();
    updatePlayback();
  };

  applyLanguage();

  /* REDUCED MOTION */

  const onMotion=()=>{
    if(reduced.matches){
      paused=true;
      clock=81;
      invalidateGeometry();
      draw();
    }

    updatePlayback();
  };

  reduced.addEventListener?.("change",onMotion);

  /* VIEWPORT MANAGEMENT */

  function checkViewport(){
    visibilityFrame=0;
    if(disposed)return;

    const vv=window.visualViewport;
    const top=vv?vv.offsetTop:0;
    const bottom=top+(vv?vv.height:window.innerHeight);

    const header=document.querySelector(".site-header");
    const headerBottom=header?header.getBoundingClientRect().bottom:top;
    const upper=Math.min(bottom,Math.max(top,headerBottom));
    const height=bottom-upper;

    const whole=scene.getBoundingClientRect();
    const field=cv.getBoundingClientRect();

    const inView=r=>Math.max(
      0,Math.min(r.bottom,bottom)-Math.max(r.top,upper)
    );

    const tolerance=4;

    if(!viewportStarted){
      const wholeFits=whole.height<=height+tolerance;
      const fieldFits=field.height<=height+tolerance;

      const ready=wholeFits
        ?inView(whole)>=whole.height-tolerance
        :fieldFits
          ?inView(field)>=field.height-tolerance
          :inView(field)>=height-tolerance;

      viewportStarted=height>0&&field.height>0&&ready;
    }

    visible=viewportStarted&&height>0&&inView(field)>1;

    updatePlayback();
  }

  function scheduleViewport(){
    if(!visibilityFrame&&!disposed){
      visibilityFrame=requestAnimationFrame(checkViewport);
    }
  }

  const observer=typeof ResizeObserver!=="undefined"
    ?new ResizeObserver(()=>{
      resize();
      if(fullViewportStart)scheduleViewport();
    }):null;

  observer?.observe(cv);

  if(!fieldOnly)observer?.observe(mount);

  const intersection=
    !fullViewportStart&&typeof IntersectionObserver!=="undefined"
    ?new IntersectionObserver(entries=>{
      visible=entries[0]?.isIntersecting??true;
      updatePlayback();
    },{threshold:.01}):null;

  intersection?.observe(scene);

  const onResize=()=>{
    resize();
    if(fullViewportStart)scheduleViewport();
  };

  window.addEventListener("resize",onResize);

  if(fullViewportStart){
    window.addEventListener("scroll",scheduleViewport,{passive:true});
    window.visualViewport?.addEventListener("resize",scheduleViewport);
    window.visualViewport?.addEventListener("scroll",scheduleViewport);
  }

  const onVisibility=()=>{
    if(fullViewportStart)scheduleViewport();
    updatePlayback();
  };

  document.addEventListener("visibilitychange",onVisibility);

  /* Refresh cached glyphs once the actual brush font loads. */

  const onFonts=()=>{
    if(disposed)return;

    GLYPH_CACHE.clear();
    invalidateGeometry();
    draw();

    if(fullViewportStart)scheduleViewport();
  };

  document.fonts?.ready.then(onFonts);

  resize(false);
  draw();

  if(fullViewportStart)scheduleViewport();

  updatePlayback();

  /* Suppress only the duplicated homepage introduction. */

  const prelude=fieldOnly?null:
    host.closest("#aiki-musubi-visualization")?.previousElementSibling;

  const duplicate=prelude?.matches(".visualization-prelude")
    ?prelude:null;

  const wasHidden=duplicate?.hidden;

  if(duplicate)duplicate.hidden=true;

  /* CLEANUP */

  return ()=>{
    disposed=true;

    if(duplicate)duplicate.hidden=wasHidden;

    stop();

    observer?.disconnect();
    intersection?.disconnect();

    if(visibilityFrame)cancelAnimationFrame(visibilityFrame);

    window.removeEventListener("resize",onResize);
    window.removeEventListener("scroll",scheduleViewport);

    window.visualViewport?.removeEventListener("resize",scheduleViewport);
    window.visualViewport?.removeEventListener("scroll",scheduleViewport);

    reduced.removeEventListener?.("change",onMotion);
    document.removeEventListener("visibilitychange",onVisibility);

    root.replaceChildren();
  };
}

/* INDEPENDENT SEITO-RYU WEB COMPONENT */

export class SeitoRyuMusubiElement extends HTMLElement{
  static observedAttributes=[
    "mode","start","controls","autoplay","viewport-start"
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

  attributeChangedCallback(name,oldValue,newValue){
    if(oldValue!==newValue&&this.isConnected&&this.cleanup){
      this.cleanup();
      this.cleanup=mountVisualization(this);
    }
  }
}

if(!customElements.get("seito-ryu-musubi")){
  customElements.define("seito-ryu-musubi",SeitoRyuMusubiElement);
}

/* END — V1.9.12 KONSHI KINJI */