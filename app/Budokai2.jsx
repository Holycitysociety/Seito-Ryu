
import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { createRoot } from "react-dom/client";
import { createThirdwebClient } from "thirdweb";

import {
  ThirdwebProvider,
  AutoConnect,
  ConnectEmbed,
  darkTheme,
  useActiveAccount,
  useActiveWallet,
  useIsAutoConnecting,
  useDisconnect
} from "thirdweb/react";

import { inAppWallet } from "thirdweb/wallets";

import originalSource from "../Budokai.html?raw";
import "../shared/aiki-musubi.js";


/* =========================================
   SEITO — BUDOKAI 2
   R09 — Email-only registration

   Original institutional landing.
   Original photographic threshold.
   No blurred or feathered image edges.
   Custom branded email authentication.
   Original digital Holy City.
   ========================================= */

const clientId =
  import.meta.env.VITE_THIRDWEB_CLIENT_ID;

const client = clientId
  ? createThirdwebClient({ clientId })
  : null;

const wallets = [
  inAppWallet({
    auth: {
      options: ["email"]
    }
  })
];

const appMetadata = {
  name: "Seito-ryū",
  description: "Ki Musubi · Ki Kōen Wallet",
  url: window.location.origin,
  logoUrl:
    window.location.origin +
    "/assets/seito-mon.png"
};

const GATE_ART =
  "/assets/budokai-threshold.PNG";

const STORAGE =
  "seito-budokai2-discovery";


/* =========================================
   SEITO THIRDWEB THEME
   ========================================= */

const seitoTheme = darkTheme({

  fontFamily:
    'Baskerville, "Bodoni 72", Georgia, serif',

  colors: {

    modalBg: "#0b1527",
    modalOverlayBg: "#050914",

    borderColor: "#806c4c",
    separatorLine: "#354158",

    primaryText: "#f2eadc",
    secondaryText: "#a8b2c6",

    primaryButtonBg: "#c8a96b",
    primaryButtonText: "#071024",

    accentButtonBg: "#c8a96b",
    accentButtonText: "#071024",
    accentText: "#dec18a",

    secondaryButtonBg: "#111e33",
    secondaryButtonHoverBg: "#1d304b",
    secondaryButtonText: "#f2eadc",

    secondaryIconColor: "#c8a96b",
    secondaryIconHoverBg: "#1d304b",
    secondaryIconHoverColor: "#ffe3a0",

    tertiaryBg: "#101b2e",
    inputAutofillBg: "#111e33",

    selectedTextBg: "#c8a96b",
    selectedTextColor: "#071024",

    scrollbarBg: "#354158",
    skeletonBg: "#18263b",

    success: "#83c6a7",
    danger: "#e5a394"

  }

});


/* =========================================
   IMPORT ORIGINAL BUDOKAI DOCUMENT
   ========================================= */

const originalDocument =
  new DOMParser().parseFromString(
    originalSource,
    "text/html"
  );

const originalStyles = Array.from(
  originalDocument.head.querySelectorAll("style")
).map(
  style => style.textContent
).join("\n");

originalDocument.body
  .querySelectorAll("script")
  .forEach(script => script.remove());

originalDocument.body
  .querySelectorAll("[src]")
  .forEach(element => {

    const src = element.getAttribute("src");

    if (src && src.startsWith("assets/")) {

      element.setAttribute("src", "/" + src);

    }

  });

originalDocument.body
  .querySelectorAll(
    ".landing-fold img, .site-header img"
  )
  .forEach(image => {

    image.setAttribute("loading", "eager");

  });

const originalMarkup = {
  __html: originalDocument.body.innerHTML
};


/* =========================================
   ORIGINAL PHOTOGRAPHIC PATHWAYS
   ========================================= */

const originalPathways = {

  "municipal-classes": {
    jp: "稽古",
    label: "Train",
    description:
      "Discover our educational programs."
  },

  partnership: {
    jp: "地域奉仕",
    label: "Serve",
    description:
      "Explore our contribution to the community."
  },

  exchange: {
    jp: "文化交流",
    label: "Exchange",
    description:
      "Discover our Charleston–Japan cultural initiative."
  },

  heritage: {
    jp: "伝統継承",
    label: "Preserve",
    description:
      "Explore our living martial heritage."
  }

};


/* =========================================
   PERSONAL EDITORIAL PATHWAYS
   ========================================= */

const paths = [

  {
    label: "I want to learn",
    jp: "稽古",
    title: "A different approach to learning",
    intro:
      "Martial education begins with a foundation of etiquette, safe practice and understanding.",
    next: "Discover the founding community",
    detail:
      "Our educational undertaking brings together structured learning, small cohorts and personal cultivation.",
    section: "municipal-classes",
    action: "Explore our programs"
  },

  {
    label: "I already practise",
    jp: "稽古帳",
    title: "Record what you practice",
    intro:
      "How much of what you learn in a class remains with you years later?",
    next: "A lifetime of learning",
    detail:
      "Begin a personal journal of practice and reflection with Keikochō, irrespective of your school or affiliation.",
    link: "/app/keikocho.html",
    action: "Open Keikochō"
  },

  {
    label: "I teach",
    jp: "指導",
    title: "Cultivating martial education",
    intro:
      "What might become possible if teachers could share their knowledge without abandoning their traditions?",
    next: "The founding community",
    detail:
      "Explore educational collaboration and the formation of the Holy City Budō Society.",
    link: "/app/#instructors",
    action: "Explore instructor participation"
  },

  {
    label: "I am interested in research",
    jp: "実験場",
    title: "The Jikkenjō",
    intro:
      "What knowledge might be recovered through comparative study of Japanese martial traditions?",
    next: "A continuing inquiry",
    detail:
      "Explore collaborative research, documentation and inquiry across Japanese martial traditions.",
    link: "/app/experience.html#jikkenjo",
    action: "Explore the Jikkenjō"
  },

  {
    label: "I wish to support the undertaking",
    jp: "気後援",
    title: "The Founding Days",
    intro:
      "What does it take to establish a living institution of martial education and culture?",
    next: "The fruits of patronage",
    detail:
      "Discover the community and educational undertaking that founding patronage could help sustain.",
    link: "/app/#patrons",
    action: "Explore patronage"
  }

];


const gates = [

  {
    jp: "武道会",
    en: "Budōkai",
    options: [0, 2]
  },

  {
    jp: "聖都流",
    en: "Seito-ryū",
    href: "/app/experience.html#seitoryu"
  },

  {
    jp: "実験場",
    en: "Jikkenjō",
    options: [3]
  },

  {
    jp: "武道工房",
    en: "Kōbō",
    href: "/app/experience.html#kobo"
  },

  {
    jp: "稽古帳",
    en: "Keikochō",
    options: [1]
  },

  {
    jp: "気後援会",
    en: "Ki Kōenkai",
    options: [4]
  }

];


function readDiscovery() {

  try {

    const raw =
      sessionStorage.getItem(STORAGE);

    const number = Number(raw);

    return raw !== null &&
      Number.isInteger(number) &&
      number >= 0 &&
      number < paths.length
      ? number
      : null;

  } catch {

    return null;

  }

}


function scrollToTop() {

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });

}


function motionBehavior() {

  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches ? "auto" : "smooth";

}


/* =========================================
   EMAIL ICON
   ========================================= */

function EmailIcon() {

  return (

    <svg viewBox="0 0 32 32" aria-hidden="true">

      <rect
        x="3"
        y="6"
        width="26"
        height="20"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M4 8 L16 18 L28 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

    </svg>

  );

}


/* =========================================
   TRADITIONAL VERMILION TORII
   ========================================= */

function RedTorii() {

  return (

    <svg
      className="r07-red-gate"
      viewBox="0 0 160 140"
      aria-hidden="true"
    >

      <path
        d="M8 20 Q80 29 152 20 L148 8 Q80 20 12 8Z"
        fill="#25242b"
      />

      <path
        d="M12 20 Q80 30 148 20 L144 30 Q80 40 16 30Z"
        fill="#ce533f"
      />

      <path
        d="M28 49 H132 V57 H28Z M42 30 L36 129 H48 L54 32Z M106 32 L112 129 H124 L118 30Z"
        fill="#b33f31"
      />

      <path
        d="M36 120 H49 V132 H35Z M111 120 H124 L125 132 H111Z"
        fill="#292731"
      />

      <rect
        x="75"
        y="33"
        width="10"
        height="16"
        fill="#b33f31"
      />

      <path
        d="M44 35 L39 118 M116 35 L121 118"
        stroke="#ed8b70"
        strokeWidth="1"
        opacity=".7"
      />

    </svg>

  );

}


/* =========================================
   ADDITIONAL EXPERIENCE STYLES
   ========================================= */

const experienceStyles = `

.r07 {
  --night:#071024;
  --midnight:#050914;
  --gold:#c8a96b;
  --light:#ffe3a0;
  --ivory:#f2eadc;
  --muted:#a8b2c6;
  --line:#303b50;
}

.r07-original[hidden] {
  display:none !important;
}

.r07 button {
  cursor:pointer;
}

.r07 button:disabled {
  cursor:wait;
}

.r07 button:focus-visible,
.r07 a:focus-visible {
  outline:2px solid #e5c994;
  outline-offset:4px;
}


/* =======================================
   STAGE 2 — PHOTOGRAPHIC THRESHOLD

   No blur.
   No duplicate background image.
   No photographic edge masks.
   ======================================= */

.r07-threshold {
  position:fixed;
  inset:0;

  z-index:1000;

  overflow-x:hidden;
  overflow-y:auto;

  overscroll-behavior:contain;

  background:#050914;

  isolation:isolate;

  animation:r07-reveal .85s ease both;
}

.r07-scene {
  --scene-height:max(780px,100svh);

  position:relative;

  width:min(
    100%,
    calc(var(--scene-height) * .5625)
  );

  height:var(--scene-height);

  margin:0 auto;

  text-align:center;

  color:var(--ivory);

  isolation:isolate;
}


/* Original photograph.
   All image edges remain crisp. */

.r07-picture {
  position:absolute;
  inset:0;

  z-index:-2;

  background-image:
    url('/assets/budokai-threshold.PNG');

  background-size:cover;
  background-position:center;
  background-repeat:no-repeat;

  border-radius:0;

  filter:none;

  mask-image:none;
  -webkit-mask-image:none;

  pointer-events:none;
}


/* Subtle contrast for the live text.
   This does not blur the photograph. */

.r07-shading {
  position:absolute;
  inset:0;

  z-index:-1;

  background:
    linear-gradient(
      180deg,
      rgba(4,10,21,.10) 0%,
      transparent 19%,
      transparent 41%,
      rgba(5,13,25,.12) 51%,
      rgba(5,13,25,.24) 74%,
      rgba(5,13,25,.42) 100%
    );

  pointer-events:none;

  mask-image:none;
  -webkit-mask-image:none;
}

.r07-close {
  position:fixed;

  top:max(12px,env(safe-area-inset-top));
  right:max(14px,env(safe-area-inset-right));

  z-index:10;

  width:42px;
  height:42px;

  border:0;

  background:transparent;

  color:#eef1f7;

  font-size:28px;
}


/* =======================================
   THRESHOLD BRANDING
   ======================================= */

.r07-brand {
  position:absolute;

  top:3.5%;
  left:5%;
  right:5%;

  text-shadow:0 2px 15px #0008;
}

.r07-brand-ornament {
  display:flex;

  align-items:center;
  justify-content:center;

  gap:12px;
}

.r07-brand-ornament::before,
.r07-brand-ornament::after {
  content:"";

  width:14%;
  height:1px;

  flex-shrink:0;

  background:
    linear-gradient(
      90deg,
      transparent,
      #e3c58d
    );
}

.r07-brand-ornament::after {
  transform:rotate(180deg);
}

.r07-brand-jp {
  color:#e8c98c;

  font-family:
    "Yuji Syuku",
    "Hiragino Mincho ProN",
    "Yu Mincho",
    serif;

  font-weight:400;
  font-size:clamp(22px,4.8vw,33px);

  letter-spacing:.065em;
  line-height:1.35;
}

.r07-brand-en {
  margin:6px 0 0;

  color:#e7c994;

  font-family:system-ui,sans-serif;

  font-size:11px;
  letter-spacing:.36em;
}

.r07-brand h1 {
  margin:9px 0 8px;

  color:#f2eadc;

  font-family:
    "Bodoni 72",
    Baskerville,
    Georgia,
    serif;

  font-weight:400;
  font-size:clamp(27px,6vw,43px);

  line-height:1.12;
}

.r07-motto {
  color:#dfc79d;

  font-family:system-ui,sans-serif;

  font-size:clamp(8px,1.9vw,10px);
  letter-spacing:.17em;
}


/* =======================================
   ROADWAY PROPOSITION
   ======================================= */

.r07-proposition {
  position:absolute;

  top:43%;
  left:6%;
  right:6%;

  color:#f4e8d4;

  text-shadow:0 2px 15px #0009;
}

.r07-proposition h2 {
  margin:0;

  font-family:
    "Bodoni 72",
    Baskerville,
    Georgia,
    serif;

  font-size:clamp(25px,5vw,35px);

  font-style:italic;
  font-weight:400;

  line-height:1.15;
}

.r07-rule {
  width:44px;
  height:1px;

  margin:13px auto;

  background:#dfbe80;

  box-shadow:0 0 10px #d6b77d44;
}

.r07-study {
  color:#eadbc1;

  font-family:system-ui,sans-serif;

  font-size:10px;
  letter-spacing:.26em;
}


/* =======================================
   EMAIL-ONLY REGISTRATION INVITATION
   ======================================= */

.r07-registration {
  position:absolute;

  top:57%;

  left:9%;
  right:9%;

  max-width:420px;

  margin:0 auto;

  text-shadow:0 2px 12px #0009;

  animation:r07-content 1s ease both;
}

.r07-registration h2 {
  margin:0 0 9px;

  color:#f2d8a6;

  font-family:
    "Bodoni 72",
    Baskerville,
    Georgia,
    serif;

  font-weight:400;
  font-size:clamp(25px,5vw,35px);

  line-height:1.15;
}

.r07-description {
  max-width:330px;

  margin:0 auto 22px;

  color:#eeeaf0;

  font-family:system-ui,sans-serif;

  font-size:12px;
  line-height:1.6;
  letter-spacing:.025em;
}

.r07-auth-buttons {
  display:grid;

  width:100%;
  max-width:370px;

  margin:0 auto;
}

.r07-auth-button {
  position:relative;

  display:flex;

  align-items:center;
  justify-content:center;

  width:100%;
  min-height:49px;

  padding:13px 12px 13px 40px;

  border:1px solid #e1c18a;
  border-radius:8px;

  background:
    linear-gradient(
      180deg,
      #e5c58d,
      #bd985e
    );

  color:#111c2b;

  font-family:system-ui,sans-serif;

  font-size:11px;
  font-weight:650;

  letter-spacing:.13em;

  box-shadow:
    inset 0 1px 0 #ffffff50,
    0 4px 18px #0003;

  transition:
    background .2s,
    box-shadow .2s;
}

.r07-auth-button svg {
  position:absolute;

  left:15px;

  width:22px;
  height:22px;

  color:#111c2b;
}

.r07-auth-button:hover {
  background:
    linear-gradient(
      180deg,
      #f0d49e,
      #cba56d
    );
}

.r07-auth-button:disabled {
  opacity:.65;
}

.r07-fine {
  color:#d0d7e2;

  font-family:system-ui,sans-serif;

  font-size:10px;

  margin:16px 0 7px;
}

.r07-public-link {
  color:#c5cfde;

  font-size:11px;

  text-decoration:underline;

  text-underline-offset:3px;
}

.r07-error {
  margin:9px 0;

  color:#ffd0bd;

  font-size:12px;
}


/* =======================================
   CUSTOM EMAIL AUTHENTICATION DIALOG

   Our modal surrounds Thirdweb ConnectEmbed.
   No standard black bottom sheet.
   No backdrop blur.
   ======================================= */

.r09-auth-layer {
  position:fixed;
  inset:0;

  z-index:2000;

  display:flex;

  align-items:center;
  justify-content:center;

  overflow-y:auto;

  overscroll-behavior:contain;

  padding:
    max(20px,env(safe-area-inset-top))
    18px
    max(20px,env(safe-area-inset-bottom));

  background:rgba(5,9,20,.94);

  backdrop-filter:none;
  -webkit-backdrop-filter:none;

  animation:r07-reveal .35s ease both;
}

.r09-auth-panel {
  position:relative;

  width:100%;
  max-width:410px;

  margin:auto;

  padding:30px 22px 20px;

  border:1px solid #806c4c;
  border-radius:13px;

  background:
    linear-gradient(
      160deg,
      #111e33,
      #0b1527 45%,
      #080f1f
    );

  color:#f2eadc;

  text-align:center;

  box-shadow:
    0 18px 70px rgba(0,0,0,.32);

  animation:r07-content .4s ease both;
}

.r09-auth-close {
  position:absolute;

  top:8px;
  right:10px;

  width:38px;
  height:38px;

  border:0;

  background:transparent;

  color:#a8b2c6;

  font-size:26px;
}

.r09-auth-mon {
  display:block;

  width:60px;
  height:auto;

  margin:0 auto 10px;
}

.r09-auth-kanji {
  color:#dec18a;

  font-family:
    "Yuji Syuku",
    "Yu Mincho",
    serif;

  font-size:30px;
  line-height:1.3;
}

.r09-auth-eyebrow {
  margin:5px 0 16px;

  color:#c8a96b;

  font-family:system-ui,sans-serif;

  font-size:9px;
  letter-spacing:.35em;
}

.r09-auth-panel h2 {
  margin:0 0 10px;

  color:#f2eadc;

  font-family:
    "Bodoni 72",
    Baskerville,
    Georgia,
    serif;

  font-weight:400;
  font-size:31px;

  line-height:1.15;
}

.r09-auth-subtitle {
  max-width:280px;

  margin:0 auto 15px;

  color:#a8b2c6;

  font-family:system-ui,sans-serif;

  font-size:12px;
  line-height:1.65;
}

.r09-auth-divider {
  width:42px;
  height:1px;

  margin:16px auto;

  background:#a88c57;
}


/* Thirdweb authentication component */

.r09-embed-wrapper {
  width:100%;
  min-width:0;

  margin:0 auto;

  text-align:left;
}

.r09-embed-wrapper > div {
  width:100% !important;
  max-width:100% !important;
  min-width:0 !important;
}

.r09-embed-wrapper input {
  font-size:16px !important;
}

.r09-auth-security {
  margin:14px 0 0;

  color:#a8b2c6;

  font-family:system-ui,sans-serif;

  font-size:10px;
  line-height:1.6;
}

.r09-auth-return {
  display:inline-block;

  margin:13px auto 0;
  padding:8px;

  border:0;

  background:transparent;

  color:#c8a96b;

  font-size:12px;

  text-decoration:underline;
  text-underline-offset:3px;
}


/* =======================================
   RESPONSIVE THRESHOLD
   ======================================= */

@media(min-height:950px) {

  .r07-brand h1 {
    font-size:44px;
  }

  .r07-brand-jp {
    font-size:33px;
  }

  .r07-proposition h2,
  .r07-registration h2 {
    font-size:36px;
  }

  .r07-description {
    font-size:14px;
  }

  .r07-auth-button {
    min-height:54px;
    font-size:12px;
  }

}

@media(max-width:380px) {

  .r07-brand h1 {
    font-size:26px;
  }

  .r07-brand-jp {
    font-size:21px;
  }

  .r07-brand-ornament {
    gap:8px;
  }

  .r07-brand-ornament::before,
  .r07-brand-ornament::after {
    width:9%;
  }

  .r07-registration {
    left:7%;
    right:7%;
  }

  .r07-auth-button {
    letter-spacing:.08em;
  }

  .r09-auth-panel {
    padding:25px 14px 18px;
  }

  .r09-auth-panel h2 {
    font-size:27px;
  }

}


/* =======================================
   DIGITAL HOLY CITY
   ======================================= */

.r07-digital {
  min-height:100svh;

  background:#071024;

  color:var(--ivory);

  font-family:
    Georgia,
    "Yu Mincho",
    serif;

  animation:r07-reveal 1s ease both;
}

.r07-digital-header {
  display:flex;

  justify-content:space-between;
  align-items:center;

  gap:12px;

  max-width:1000px;

  margin:auto;
  padding:18px 20px;

  border-bottom:1px solid #303b50;
}

.r07-digital-brand {
  display:flex;

  align-items:center;

  gap:12px;

  text-decoration:none;
}

.r07-digital-brand img {
  width:46px;
}

.r07-digital-jp {
  color:#ffe3a0;

  font-family:
    "Yuji Syuku",
    "Yu Mincho",
    serif;

  font-size:22px;
}

.r07-digital-en {
  color:#c8a96b;

  margin-top:5px;

  font-size:9px;
  letter-spacing:.15em;
}

.r07-digital button,
.r07-action {
  display:inline-block;

  padding:12px 16px;

  border:1px solid #9c855d;
  border-radius:6px;

  background:transparent;

  color:#e6d4b5;

  text-decoration:none;
  text-align:center;

  font:inherit;
}

.r07-digital button:disabled {
  opacity:.4;
}

.r07-digital .r07-primary {
  background:#c8a96b;

  color:#071024;
}

.r07-digital .r07-quiet {
  padding:8px;

  border:0;

  color:#a8b2c6;

  font-size:13px;

  text-decoration:underline;
}

.r07-city {
  max-width:960px;

  margin:auto;

  padding:22px 16px 40px;

  text-align:center;
}

.r07-eyebrow {
  color:#c8a96b;

  font-size:10px;

  letter-spacing:.18em;

  text-transform:uppercase;
}

.r07-city h1 {
  color:#ffe3a0;

  font-size:clamp(28px,5vw,40px);

  font-weight:400;

  margin:12px 0;
}

.r07-city-field {
  width:min(100%,560px);

  margin:auto;
}

.r07-city-field aiki-musubi {
  display:block;

  width:100%;
}


/* =======================================
   TRADITIONAL RED TORII CAROUSEL
   ======================================= */

.r07-gate-rail {
  position:relative;

  max-width:760px;

  margin:18px auto;
}

.r07-gate-rail::before {
  content:"";

  position:absolute;

  bottom:45px;
  left:0;
  right:0;

  height:1px;

  background:
    linear-gradient(
      90deg,
      transparent,
      #9eaeca80,
      transparent
    );

  pointer-events:none;
}

.r07-gate-track {
  position:relative;

  display:flex;

  gap:10px;

  overflow-x:auto;

  scroll-snap-type:x mandatory;

  padding:8px 2px 12px;

  scrollbar-width:thin;
}

.r07-digital .r07-gate-card {
  flex:0 0 clamp(115px,23vw,155px);

  min-width:0;

  scroll-snap-align:start;

  padding:8px 5px;

  border:1px solid transparent;
  border-radius:8px;

  background:transparent;

  color:#a8b2c6;
}

.r07-digital
.r07-gate-card[aria-pressed="true"] {
  border-color:#9e8050;

  color:#ffe3a0;

  background:#10182a;
}

.r07-red-gate {
  display:block;

  width:90%;
  max-width:115px;

  margin:0 auto 4px;

  filter:drop-shadow(0 0 8px #d04f3826);
}

.r07-gate-card[aria-pressed="true"]
.r07-red-gate {
  filter:drop-shadow(0 0 12px #ef675e70);
}

.r07-gate-card span {
  display:block;

  font-size:12px;
}

.r07-gate-card .r07-gate-jp {
  font-family:
    "Yuji Syuku",
    "Yu Mincho",
    serif;

  font-size:20px;

  color:#ffe3a0;
}

.r07-rail-controls {
  display:flex;

  justify-content:center;
  align-items:center;

  gap:18px;
}

.r07-rail-controls button {
  padding:4px 14px;
}

.r07-city-actions {
  max-width:480px;

  margin:24px auto 0;
}

.r07-city-actions button,
.r07-city-actions a {
  display:block;

  width:100%;

  margin:10px 0 0;
}

.r07-pathway-continuation {
  padding:18px;

  margin:20px auto;

  max-width:480px;

  border-top:1px solid #303b50;
  border-bottom:1px solid #303b50;
}

.r07-pathway-continuation h2 {
  margin:8px 0;

  color:#ffe3a0;

  font-weight:400;
}


/* =======================================
   EDITORIAL DISCOVERY
   ======================================= */

.r07-editorial {
  padding:32px 20px 48px;
}

.r07-editorial-panel {
  width:100%;

  max-width:520px;

  margin:auto;

  text-align:center;
}

.r07-post {
  margin:20px 0;

  padding:30px 23px;

  min-height:250px;

  background:#101b2c;

  border:1px solid #35445a;
  border-radius:12px;
}

.r07-post-jp {
  color:#ffe3a0;

  font-family:
    "Yuji Syuku",
    "Yu Mincho",
    serif;

  font-size:42px;
}

.r07-post h1 {
  color:#eee7d8;

  font-size:30px;

  font-weight:400;

  line-height:1.2;
}

.r07-post p {
  color:#c5ceda;

  font-size:17px;

  line-height:1.65;
}

.r07-post-controls {
  display:flex;

  justify-content:center;
  align-items:center;

  gap:18px;

  margin:18px auto;
}

.r07-wide {
  display:block !important;

  width:100%;

  margin:12px auto;
}


/* =======================================
   TRANSITIONS
   ======================================= */

@keyframes r07-reveal {

  from { opacity:0; }

  to { opacity:1; }

}

@keyframes r07-content {

  from {
    opacity:0;
    transform:translateY(8px);
  }

  to {
    opacity:1;
    transform:translateY(0);
  }

}

@media(prefers-reduced-motion:reduce) {

  .r07 *,
  .r07 *::before,
  .r07 *::after {

    animation-duration:.01ms !important;

    scroll-behavior:auto !important;

  }

}

`;


/* =========================================
   ORIGINAL BUDOKAI PAGE
   ========================================= */

const OriginalBudokai = React.memo(

  function OriginalBudokai({
    visible,
    originalRef
  }) {

    return (

      <div
        ref={originalRef}
        className="r07-original"
        hidden={!visible}
        dangerouslySetInnerHTML={originalMarkup}
      />

    );

  }

);


/* =========================================
   APPLICATION
   ========================================= */

function Journey() {

  const account = useActiveAccount();

  const wallet = useActiveWallet();

  const reconnecting =
    useIsAutoConnecting();

  const { disconnect } = useDisconnect();

  const signedIn = Boolean(
    client &&
    account &&
    wallet?.id === wallets[0].id
  );

  const [stage, setStage] =
    useState("arrival");

  const [gateOpen, setGateOpen] =
    useState(false);

  const [emailOpen, setEmailOpen] =
    useState(false);

  const [ready, setReady] =
    useState(false);

  const [error, setError] =
    useState("");

  const [choice, setChoice] =
    useState(readDiscovery);

  const [article, setArticle] =
    useState(0);

  const [gateIndex, setGateIndex] =
    useState(0);

  const [requestedSection, setRequestedSection] =
    useState(null);

  const [readingOriginal, setReadingOriginal] =
    useState(false);

  const [readingTarget, setReadingTarget] =
    useState(null);

  const originalRef = useRef(null);

  const digitalRef = useRef(null);

  const thresholdRef = useRef(null);

  const authRef = useRef(null);

  const authCloseRef = useRef(null);

  const gateButton = useRef(null);

  const rail = useRef(null);

  const armed = useRef(true);

  const previousFocus = useRef(null);

  const selected =
    choice === null ? null : paths[choice];

  const gate = gates[gateIndex];

  const pathway =
    requestedSection
      ? originalPathways[requestedSection]
      : null;


  /* =======================================
     ORIGINAL DOCUMENT METADATA
     ======================================= */

  useEffect(() => {

    document.documentElement.lang = "en";

    document.documentElement.setAttribute(
      "translate",
      "no"
    );

    document.documentElement.classList.add(
      "notranslate"
    );

    document.title =
      "聖都合気武道会 | Holy City Budō Society";

    const inserted = [];

    const originalLinks =
      originalDocument.head.querySelectorAll(
        'link[rel="stylesheet"], link[rel="preconnect"]'
      );

    originalLinks.forEach(link => {

      const copy = link.cloneNode(true);

      document.head.appendChild(copy);

      inserted.push(copy);

    });

    ["google", "googlebot"].forEach(name => {

      const meta =
        document.createElement("meta");

      meta.name = name;

      meta.content = "notranslate";

      document.head.appendChild(meta);

      inserted.push(meta);

    });

    return () => {

      inserted.forEach(
        element => element.remove()
      );

    };

  }, []);


  /* =======================================
     LOAD ORIGINAL FIRST FOLD
     ======================================= */

  useEffect(() => {

    let active = true;

    const images = Array.from(
      originalRef.current?.querySelectorAll(
        ".landing-fold img, .site-header img"
      ) || []
    );

    const imagePromises = images.map(image =>

      new Promise(resolve => {

        if (image.complete) {

          resolve();

        } else {

          image.addEventListener(
            "load",
            resolve,
            { once:true }
          );

          image.addEventListener(
            "error",
            resolve,
            { once:true }
          );

        }

      })

    );

    const pageLoaded = new Promise(resolve => {

      if (document.readyState === "complete") {

        resolve();

      } else {

        window.addEventListener(
          "load",
          resolve,
          { once:true }
        );

      }

    });

    const fontsLoaded =
      document.fonts?.ready ||
      Promise.resolve();

    Promise.all([
      pageLoaded,
      fontsLoaded,
      ...imagePromises
    ]).then(() => {

      if (!active) return;

      setReady(true);

      const thresholdImage = new Image();

      thresholdImage.src = GATE_ART;

    });

    return () => {

      active = false;

    };

  }, []);


  /* =======================================
     ORIGINAL STICKY HEADER AND PARALLAX
     ======================================= */

  useEffect(() => {

    if (stage !== "arrival") return;

    const stickyHeader =
      originalRef.current?.querySelector(
        ".site-header"
      );

    const hero =
      originalRef.current?.querySelector(
        ".bk-hero"
      );

    const reducedMotionQuery =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    let frame = 0;

    function updateScrollEffects() {

      frame = 0;

      if (stickyHeader) {

        stickyHeader.classList.toggle(

          "is-scrolled",

          window.scrollY >=
            stickyHeader.offsetHeight

        );

      }

      if (hero) {

        const travelRatio = parseFloat(

          getComputedStyle(hero).getPropertyValue(
            "--hero-parallax-travel"
          )

        ) || 0;

        const maxShift =
          hero.offsetHeight * travelRatio;

        const offset =
          reducedMotionQuery.matches

            ? 0

            : Math.min(
                maxShift,
                Math.max(
                  0,
                  window.scrollY * .08
                )
              );

        hero.style.setProperty(
          "--hero-parallax-y",
          offset.toFixed(1) + "px"
        );

      }

    }

    function scheduleScrollEffects() {

      if (frame) return;

      frame = requestAnimationFrame(
        updateScrollEffects
      );

    }

    window.addEventListener(
      "scroll",
      scheduleScrollEffects,
      { passive:true }
    );

    window.addEventListener(
      "resize",
      scheduleScrollEffects
    );

    reducedMotionQuery.addEventListener?.(
      "change",
      scheduleScrollEffects
    );

    updateScrollEffects();

    return () => {

      if (frame) cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        scheduleScrollEffects
      );

      window.removeEventListener(
        "resize",
        scheduleScrollEffects
      );

      reducedMotionQuery.removeEventListener?.(
        "change",
        scheduleScrollEffects
      );

    };

  }, [stage]);


  /* =======================================
     ENTER DIGITAL CITY
     ======================================= */

  function enterCity() {

    setEmailOpen(false);
    setGateOpen(false);

    setError("");

    setStage("city");

    setReadingOriginal(false);

  }


  /* =======================================
     REQUEST ENTRY
     ======================================= */

  function requestEntry(section = null) {

    if (!ready) return;

    armed.current = false;

    previousFocus.current =
      document.activeElement;

    setRequestedSection(section);

    setGateIndex(0);

    if (signedIn) {

      enterCity();

    } else {

      setError("");

      setEmailOpen(false);

      setGateOpen(true);

    }

  }


  /* =======================================
     ORIGINAL PHOTOGRAPHIC PATHWAYS
     ======================================= */

  useEffect(() => {

    const page = originalRef.current;

    if (!page || stage !== "arrival") return;

    function handleOriginalClick(event) {

      const tile = event.target.closest(
        ".photo-tile"
      );

      const menu = event.target.closest(
        ".menu"
      );

      if (!tile && !menu) return;

      let section = "municipal-classes";

      if (tile) {

        section = tile.getAttribute("href")
          ?.replace(/^#/, "");

      }

      if (!originalPathways[section]) return;

      event.preventDefault();

      if (readingOriginal) {

        document.getElementById(section)
          ?.scrollIntoView({

            behavior:motionBehavior(),

            block:"start"

          });

        return;

      }

      requestEntry(section);

    }

    page.addEventListener(
      "click",
      handleOriginalClick
    );

    return () => {

      page.removeEventListener(
        "click",
        handleOriginalClick
      );

    };

  }, [
    ready,
    stage,
    signedIn,
    readingOriginal
  ]);


  /* =======================================
     SCROLL-TRIGGERED THRESHOLD
     ======================================= */

  useEffect(() => {

    if (
      !ready ||
      stage !== "arrival" ||
      gateOpen ||
      readingOriginal
    ) return;

    const pathways =
      originalRef.current?.querySelector(
        ".photo-pathways"
      );

    if (!pathways) return;

    let previousY = window.scrollY;

    function onScroll() {

      const y = window.scrollY;

      const movingDown = y > previousY;

      previousY = y;

      if (y < 5) {

        armed.current = true;

      }

      const foldBottom =
        pathways.getBoundingClientRect().bottom;

      if (
        movingDown &&
        armed.current &&
        foldBottom <= window.innerHeight - 20
      ) {

        requestEntry();

      }

    }

    window.addEventListener(
      "scroll",
      onScroll,
      { passive:true }
    );

    return () => {

      window.removeEventListener(
        "scroll",
        onScroll
      );

    };

  }, [
    ready,
    stage,
    gateOpen,
    signedIn,
    readingOriginal
  ]);


  /* =======================================
     SUCCESSFUL THIRDWEB CONNECTION
     ======================================= */

  useEffect(() => {

    if (gateOpen && signedIn) {

      enterCity();

    }

  }, [gateOpen, signedIn]);


  /* =======================================
     PAGE POSITION AFTER TRANSITIONS
     ======================================= */

  useEffect(() => {

    if (stage === "arrival" && readingTarget) {

      const frame = requestAnimationFrame(() => {

        document.getElementById(readingTarget)
          ?.scrollIntoView({

            behavior:"instant",

            block:"start"

          });

        setReadingTarget(null);

      });

      return () => cancelAnimationFrame(frame);

    }

    if (stage !== "arrival" || !readingOriginal) {

      scrollToTop();

    }

  }, [
    stage,
    readingTarget,
    readingOriginal
  ]);


  /* =======================================
     LOCK THE UNDERLYING PAGE
     ======================================= */

  useEffect(() => {

    if (!gateOpen) return;

    const oldOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const original = originalRef.current;
    const digital = digitalRef.current;

    if (original) original.inert = true;
    if (digital) digital.inert = true;

    return () => {

      document.body.style.overflow =
        oldOverflow;

      if (original) original.inert = false;
      if (digital) digital.inert = false;

    };

  }, [gateOpen, stage]);


  /* =======================================
     MODAL ACCESSIBILITY AND FOCUS

     Only the active dialog is interactive.
     ======================================= */

  useEffect(() => {

    if (!gateOpen) return;

    const threshold = thresholdRef.current;

    if (threshold) {

      threshold.inert = emailOpen;

    }

    const currentDialog = emailOpen
      ? authRef.current
      : threshold;

    const focusFrame =
      requestAnimationFrame(() => {

        if (emailOpen) {

          authCloseRef.current?.focus({
            preventScroll:true
          });

        } else {

          gateButton.current?.focus({
            preventScroll:true
          });

        }

      });

    function handleKey(event) {

      if (event.key === "Escape") {

        event.preventDefault();

        if (emailOpen) {

          setEmailOpen(false);

        } else {

          closeGate();

        }

        return;

      }

      if (event.key !== "Tab") return;

      const elements = Array.from(

        currentDialog?.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) || []

      ).filter(element =>
        element.getClientRects().length > 0 &&
        element.tabIndex >= 0
      );

      if (!elements.length) return;

      const first = elements[0];

      const last =
        elements[elements.length - 1];

      if (
        event.shiftKey &&
        (
          document.activeElement === first ||
          !currentDialog?.contains(
            document.activeElement
          )
        )
      ) {

        event.preventDefault();

        last.focus();

      } else if (
        !event.shiftKey &&
        (
          document.activeElement === last ||
          !currentDialog?.contains(
            document.activeElement
          )
        )
      ) {

        event.preventDefault();

        first.focus();

      }

    }

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {

      cancelAnimationFrame(focusFrame);

      if (threshold) {

        threshold.inert = false;

      }

      window.removeEventListener(
        "keydown",
        handleKey
      );

    };

  }, [
    gateOpen,
    emailOpen
  ]);


  function closeGate() {

    setEmailOpen(false);

    setGateOpen(false);

    setError("");

    armed.current = true;

    scrollToTop();

    requestAnimationFrame(() => {

      previousFocus.current?.focus?.({
        preventScroll:true
      });

    });

  }


  /* =======================================
     OPEN CUSTOM EMAIL AUTHENTICATION
     ======================================= */

  function openEmailSignIn() {

    if (signedIn) {

      enterCity();

      return;

    }

    if (!client) {

      setError(
        "Sign-in is temporarily unavailable."
      );

      return;

    }

    if (reconnecting) return;

    setError("");

    setEmailOpen(true);

  }


  /* =======================================
     RETURN TO ORIGINAL PAGE
     ======================================= */

  function readOriginalSection(section) {

    setEmailOpen(false);

    setGateOpen(false);

    setReadingOriginal(true);

    setReadingTarget(section);

    setStage("arrival");

  }


  function returnToEntrance() {

    setStage("arrival");

    setEmailOpen(false);

    setGateOpen(false);

    setReadingOriginal(false);

    setReadingTarget(null);

    setRequestedSection(null);

    setError("");

    armed.current = true;

    requestAnimationFrame(scrollToTop);

  }


  async function signOut() {

    if (wallet) {

      try {

        await disconnect(wallet);

      } catch {

        return;

      }

    }

    setChoice(null);

    setArticle(0);

    setGateIndex(0);

    returnToEntrance();

    try {

      sessionStorage.removeItem(STORAGE);

    } catch {}

  }


  /* =======================================
     PERSONAL DISCOVERY
     ======================================= */

  function choose(index) {

    setChoice(index);

    setArticle(0);

    setStage("post");

    try {

      sessionStorage.setItem(
        STORAGE,
        String(index)
      );

    } catch {}

  }


  function moveRail(direction) {

    rail.current?.scrollBy({

      left:direction * 250,

      behavior:motionBehavior()

    });

  }


  /* =======================================
     DIGITAL HEADER
     ======================================= */

  function DigitalHeader() {

    return (

      <header className="r07-digital-header">

        <a
          className="r07-digital-brand"
          href="/app/budokai2.html"
          onClick={event => {

            event.preventDefault();

            returnToEntrance();

          }}
        >

          <img
            src="/assets/seito-mon.png"
            alt=""
          />

          <div>

            <div className="r07-digital-jp">

              聖都合気武道会

            </div>

            <div className="r07-digital-en">

              HOLY CITY BUDŌKAI

            </div>

          </div>

        </a>

        <button
          className="r07-quiet"
          onClick={signOut}
        >

          Sign out

        </button>

      </header>

    );

  }


  /* =======================================
     RENDER
     ======================================= */

  return (

    <div className="r07">

      <style>{originalStyles}</style>

      <style>{experienceStyles}</style>

      {client && (

        <AutoConnect
          client={client}
          wallets={wallets}
          appMetadata={appMetadata}
          timeout={15000}
        />

      )}


      {/* ===================================
          STAGE 1 — ORIGINAL BUDOKAI
          =================================== */}

      <OriginalBudokai
        visible={stage === "arrival"}
        originalRef={originalRef}
      />


      {/* ===================================
          STAGES 3 AND 4
          DIGITAL HOLY CITY AND DISCOVERY
          =================================== */}

      {stage !== "arrival" && (

        <div
          ref={digitalRef}
          className="r07-digital"
        >

          <DigitalHeader/>

          {!signedIn ? (

            <main className="r07-editorial">

              <section className="r07-editorial-panel">

                <h1>

                  Continue your discovery

                </h1>

                <button
                  className="r07-primary r07-wide"
                  onClick={() => setGateOpen(true)}
                >

                  Sign in

                </button>

              </section>

            </main>

          ) : stage === "city" ? (

            <main className="r07-city">

              <p className="r07-eyebrow">

                聖都 · HOLY CITY

              </p>


              {/* Original shared visualization */}

              <div className="r07-city-field">

                <aiki-musubi
                  manifestation="budokai"
                  mode="field"
                  start="25"
                  controls="false"
                />

              </div>

              <h1>

                Discover the Holy City

              </h1>

              <p>

                Choose where you wish to begin.

              </p>


              {/* Traditional vermilion gates */}

              <div className="r07-gate-rail">

                <div
                  className="r07-gate-track"
                  ref={rail}
                  aria-label="Institutional entrances"
                >

                  {gates.map((g, index) => (

                    <button
                      key={g.en}
                      className="r07-gate-card"
                      aria-pressed={index === gateIndex}
                      onClick={() => setGateIndex(index)}
                    >

                      <RedTorii/>

                      <span className="r07-gate-jp">

                        {g.jp}

                      </span>

                      <span>

                        {g.en}

                      </span>

                    </button>

                  ))}

                </div>

              </div>

              <div className="r07-rail-controls">

                <button
                  onClick={() => moveRail(-1)}
                  aria-label="Scroll gates left"
                >

                  ‹

                </button>

                <span className="r07-fine">

                  Explore the entrances

                </span>

                <button
                  onClick={() => moveRail(1)}
                  aria-label="Scroll gates right"
                >

                  ›

                </button>

              </div>


              {/* Preserve original visitor intent */}

              {pathway && gateIndex === 0 && (

                <section
                  className="r07-pathway-continuation"
                >

                  <p className="r07-eyebrow">

                    Your chosen pathway

                  </p>

                  <h2>

                    {pathway.jp} · {pathway.label}

                  </h2>

                  <p>

                    {pathway.description}

                  </p>

                  <button
                    className="r07-primary r07-wide"
                    onClick={() =>
                      readOriginalSection(requestedSection)
                    }
                  >

                    Continue exploring {pathway.label}

                  </button>

                </section>

              )}


              {/* Personal participation options */}

              <div className="r07-city-actions">

                <p className="r07-eyebrow">

                  {gate.jp} · {gate.en}

                </p>

                {gate.options?.map(index => (

                  <button
                    key={index}
                    onClick={() => choose(index)}
                  >

                    {paths[index].label} ›

                  </button>

                ))}

                {gate.href && (

                  <a
                    className="r07-action"
                    href={gate.href}
                  >

                    Explore {gate.en}

                  </a>

                )}

                {gateIndex === 0 && (

                  <button
                    onClick={() =>
                      readOriginalSection("aiki")
                    }
                  >

                    Discover our founding principles

                  </button>

                )}

                {selected && (

                  <button
                    className="r07-quiet"
                    onClick={() => setStage("post")}
                  >

                    Resume my discovery

                  </button>

                )}

                <button
                  className="r07-quiet"
                  onClick={returnToEntrance}
                >

                  Return to the entrance

                </button>

              </div>

            </main>

          ) : selected && (

            <main className="r07-editorial">

              <section className="r07-editorial-panel">

                <p className="r07-eyebrow">

                  Your discovery

                </p>

                <article
                  className="r07-post"
                  aria-live="polite"
                >

                  <div className="r07-post-jp">

                    {selected.jp}

                  </div>

                  <h1>

                    {article === 0
                      ? selected.title
                      : selected.next}

                  </h1>

                  <p>

                    {article === 0
                      ? selected.intro
                      : selected.detail}

                  </p>

                </article>

                <div className="r07-post-controls">

                  <button
                    disabled={article === 0}
                    onClick={() => setArticle(0)}
                    aria-label="Previous post"
                  >

                    ‹

                  </button>

                  <span className="r07-fine">

                    {article + 1} / 2

                  </span>

                  <button
                    disabled={article === 1}
                    onClick={() => setArticle(1)}
                    aria-label="Next post"
                  >

                    ›

                  </button>

                </div>

                {article === 0 ? (

                  <button
                    className="r07-primary r07-wide"
                    onClick={() => setArticle(1)}
                  >

                    Continue your discovery

                  </button>

                ) : selected.section ? (

                  <button
                    className="r07-primary r07-wide"
                    onClick={() =>
                      readOriginalSection(selected.section)
                    }
                  >

                    {selected.action}

                  </button>

                ) : (

                  <a
                    className="r07-action r07-primary r07-wide"
                    href={selected.link}
                  >

                    {selected.action}

                  </a>

                )}

                <button
                  className="r07-quiet"
                  onClick={() => setStage("city")}
                >

                  Discover another interest

                </button>

                <p className="r07-fine">

                  Your interests do not confer
                  membership or rank.

                </p>

              </section>

            </main>

          )}

        </div>

      )}


      {/* ===================================
          STAGE 2 — PHOTOGRAPHIC THRESHOLD

          Original image.
          Crisp edges.
          Solid midnight-indigo surroundings.
          Email only.
          =================================== */}

      {gateOpen && (

        <div
          ref={thresholdRef}
          className="r07-threshold"
          role="dialog"
          aria-modal={!emailOpen}
          aria-hidden={emailOpen}
          aria-labelledby="r07-gate-title"
        >

          <button
            className="r07-close"
            aria-label="Close registration"
            onClick={closeGate}
          >

            ×

          </button>

          <div className="r07-scene">

            <div
              className="r07-picture"
              aria-hidden="true"
            />

            <div
              className="r07-shading"
              aria-hidden="true"
            />


            {/* Institutional branding */}

            <div className="r07-brand">

              <div className="r07-brand-ornament">

                <div
                  className="r07-brand-jp"
                  lang="ja"
                >

                  聖都合気武道会

                </div>

              </div>

              <div className="r07-brand-en">

                SEITO-RYŪ

              </div>

              <h1>

                Holy City Budōkai

              </h1>

              <div className="r07-motto">

                TRADITION · DISCIPLINE · COMMUNITY

              </div>

            </div>


            {/* The photographic gate
                remains unobstructed. */}


            {/* Roadway proposition */}

            <div className="r07-proposition">

              <h2>

                A Budōkai for

                <br/>

                Modern Tradition

              </h2>

              <div className="r07-rule"/>

              <div className="r07-study">

                STUDY · TRAIN · BELONG

              </div>

            </div>


            {/* Email-only invitation */}

            <section className="r07-registration">

              <h2 id="r07-gate-title">

                Enter through the gate

              </h2>

              <p className="r07-description">

                You’ve reached the threshold.

                <br/>

                Sign in to continue exploring

                <br/>

                the Holy City Budōkai.

              </p>

              <div className="r07-auth-buttons">

                <button
                  ref={gateButton}
                  className="r07-auth-button"
                  disabled={reconnecting}
                  onClick={openEmailSignIn}
                >

                  <EmailIcon/>

                  {reconnecting
                    ? "CONNECTING…"
                    : "SIGN IN WITH EMAIL"}

                </button>

              </div>

              {error && (

                <p
                  className="r07-error"
                  role="alert"
                >

                  {error}

                </p>

              )}

              <div className="r07-fine">

                Free account · No membership commitment

              </div>

              <a
                className="r07-public-link"
                href="/Budokai.html"
              >

                Public information

              </a>

            </section>

          </div>

        </div>

      )}


      {/* ===================================
          CUSTOM EMAIL AUTHENTICATION

          Thirdweb still controls email
          verification and wallet creation.

          SEITO controls the surrounding
          presentation and visual theme.
          =================================== */}

      {gateOpen && emailOpen && client && (

        <div
          ref={authRef}
          className="r09-auth-layer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="r09-auth-title"
        >

          <section className="r09-auth-panel">

            <button
              ref={authCloseRef}
              className="r09-auth-close"
              aria-label="Close email sign-in"
              onClick={() => setEmailOpen(false)}
            >

              ×

            </button>

            <img
              className="r09-auth-mon"
              src="/assets/seito-mon.png"
              alt=""
            />

            <div
              className="r09-auth-kanji"
              lang="ja"
            >

              聖都

            </div>

            <div className="r09-auth-eyebrow">

              HOLY CITY

            </div>

            <h2 id="r09-auth-title">

              Enter the Holy City

            </h2>

            <p className="r09-auth-subtitle">

              Continue your discovery
              with your email address.

            </p>

            <div className="r09-auth-divider"/>


            {/* Actual Thirdweb email UI */}

            <div className="r09-embed-wrapper">

              <ConnectEmbed

                client={client}

                wallets={wallets}

                appMetadata={appMetadata}

                theme={seitoTheme}

                autoConnect={false}

                showAllWallets={false}

                showThirdwebBranding={true}

                modalSize="compact"

                style={{

                  width:"100%",

                  maxWidth:"100%",

                  minWidth:0,

                  border:"none",

                  background:"transparent"

                }}

              />

            </div>

            <p className="r09-auth-security">

              Secure email verification

              <br/>

              Free account · No membership commitment

            </p>

            <button
              className="r09-auth-return"
              onClick={() => setEmailOpen(false)}
            >

              Return to the gate

            </button>

          </section>

        </div>

      )}

    </div>

  );

}


/* =========================================
   APPLICATION MOUNT
   ========================================= */

createRoot(
  document.getElementById("root")
).render(

  <ThirdwebProvider>

    <Journey/>

  </ThirdwebProvider>

);
