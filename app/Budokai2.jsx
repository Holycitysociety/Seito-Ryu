
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createThirdwebClient } from "thirdweb";

import {
  ThirdwebProvider,
  AutoConnect,
  useActiveAccount,
  useActiveWallet,
  useConnectModal,
  useIsAutoConnecting,
  useDisconnect
} from "thirdweb/react";

import { inAppWallet } from "thirdweb/wallets";
import "../shared/aiki-musubi.js";

/* =========================================
   SEITO — BUDOKAI 2
   R06 — Cinematic registration composition

   Stage 1: Ravenel Bridge
   Stage 2: Photographic Charleston gate
   Stage 3: Aiki Musubi and vermilion torii
   ========================================= */

const clientId = import.meta.env.VITE_THIRDWEB_CLIENT_ID;

const client = clientId
  ? createThirdwebClient({ clientId })
  : null;

const wallets = [
  inAppWallet({
    auth: {
      options: ["email", "google", "passkey"]
    }
  })
];

const appMetadata = {
  name: "Seito-ryū",
  description: "Ki Musubi · Ki Kōen Wallet",
  url: window.location.origin,
  logoUrl: window.location.origin + "/assets/seito-mon.png"
};

const HERO = "/assets/Charleston-hero.jpg";
const GATE_ART = "/assets/budokai-threshold.PNG";
const STORAGE = "seito-budokai2-discovery";

/* =========================================
   EDITORIAL PATHWAYS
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
    link: "/app/budokai.html",
    action: "Explore the Society"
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
    const raw = sessionStorage.getItem(STORAGE);
    const n = Number(raw);

    return raw !== null &&
      Number.isInteger(n) &&
      n >= 0 &&
      n < paths.length
      ? n : null;
  } catch {
    return null;
  }
}

/* =========================================
   SIGN-IN ICONS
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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M27 16 H16 M25 8 A11 11 0 1 0 27 16 V13"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
      />
    </svg>
  );
}

function PasskeyIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle
        cx="21"
        cy="10"
        r="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M16 15 L4 27 V30 H9 L12 27 L10 25 L14 21"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* =========================================
   TRADITIONAL VERMILION TORII
   Stage 3 only
   ========================================= */

function RedTorii() {
  return (
    <svg
      className="red-gate"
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
   VISUAL STYLES
   ========================================= */

const styles = `

.journey {
  --night:#071024;
  --gold:#c8a96b;
  --light:#ffe3a0;
  --muted:#a8b2c6;
  --line:#303b50;

  min-height:100svh;
  background:var(--night);
  color:#eee7d8;
  font-family:Georgia,"Yu Mincho",serif;
}

/* =======================================
   STAGE 1 — RAVENEL LANDING
   ======================================= */

.journey .arrival {
  min-height:100svh;
  display:flex;
  flex-direction:column;
}

.journey .original-header {
  width:100%;
  max-width:1000px;
  margin:0 auto;
  padding:20px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  border-bottom:1px solid var(--line);
}

.journey .original-header a {
  color:inherit;
  text-decoration:none;
}

.journey .brand-jp {
  color:var(--light);
  font-size:21px;
}

.journey .brand-en {
  color:var(--gold);
  font-size:9px;
  letter-spacing:.16em;
  margin-top:7px;
}

.journey .header-actions {
  display:flex;
  align-items:center;
  gap:8px;
}

.journey .header-actions button {
  border-radius:0;
  font-size:11px;
  padding:9px;
}

.journey .ravenel-hero {
  flex:1;
  min-height:420px;
  display:flex;
  align-items:center;
  justify-content:center;
  text-align:center;
  padding:45px 24px;

  background:
    linear-gradient(
      180deg,
      #07102465,
      #071024b0 65%,
      #071024
    ),
    url('/assets/Charleston-hero.jpg')
    center center/cover no-repeat,
    #142644;
}

.journey .hero-content {
  width:100%;
  max-width:740px;
}

.journey .ravenel-hero .kanji {
  font-size:clamp(30px,7vw,57px);
  letter-spacing:.07em;
  color:var(--light);
  text-shadow:0 2px 20px #000;
}

.journey .ravenel-hero h1 {
  font-size:clamp(24px,5vw,36px);
  letter-spacing:.09em;
  margin:18px 0;
}

.journey .ravenel-hero p {
  color:#eee7d8;
  max-width:550px;
  margin:15px auto;
  font-size:14px;
  line-height:1.9;
}

.journey .eyebrow {
  color:var(--gold);
  font-size:10px;
  letter-spacing:.18em;
  text-transform:uppercase;
  line-height:1.7;
}

.journey .invitation {
  color:var(--light);
  font-style:italic;
  font-size:19px;
  margin:28px 0;
}

.journey .discover {
  background:var(--gold);
  color:var(--night);
  font-size:11px;
  letter-spacing:.12em;
  padding:15px 22px;
  border-radius:0;
}

.journey .scroll-hint {
  text-align:center;
  color:var(--gold);
  padding:12px;
  font-size:23px;
  line-height:1;
}

.journey .threshold-marker {
  min-height:180px;
  padding:35px 20px;
  text-align:center;
  background:var(--night);
}

.journey .threshold-marker a {
  color:var(--muted);
  font-size:12px;
}

/* =======================================
   STAGE 2 — PHOTOGRAPHIC THRESHOLD
   ======================================= */

.journey .gate-overlay {
  position:fixed;
  inset:0;
  z-index:40;

  overflow-y:auto;
  overflow-x:hidden;
  overscroll-behavior:contain;

  background:#0b192b;

  isolation:isolate;
  animation:threshold-reveal .85s ease both;
}

/* Atmospheric extensions for wide screens */

.journey .threshold-atmosphere {
  position:fixed;
  inset:-30px;

  z-index:-2;

  background-image:
    url('/assets/budokai-threshold.PNG');

  background-size:cover;
  background-position:center;

  filter:blur(35px) brightness(.45);
  transform:scale(1.08);

  pointer-events:none;
}

/* Full-height portrait composition */

.journey .threshold-scene {
  position:relative;

  width:min(100%,max(427.5px,56.25svh));

  min-height:760px;
  height:100svh;

  margin:0 auto;

  text-align:center;
  isolation:isolate;
}

/* Entire photograph, without rounded corners */

.journey .threshold-picture {
  position:absolute;
  inset:0;

  z-index:-2;

  background-image:
    url('/assets/budokai-threshold.PNG');

  background-size:cover;
  background-position:center;

  background-repeat:no-repeat;

  pointer-events:none;
}

/* Gentle shading only where text needs it */

.journey .threshold-shading {
  position:absolute;
  inset:0;

  z-index:-1;

  background:
    linear-gradient(
      180deg,
      rgba(4,10,21,.12) 0%,
      transparent 19%,
      transparent 41%,
      rgba(5,13,25,.12) 51%,
      rgba(5,13,25,.28) 74%,
      rgba(5,13,25,.42) 100%
    );

  pointer-events:none;
}

/* =======================================
   UPPER BRANDING — OPEN SKY
   ======================================= */

.journey .threshold-brand {
  position:absolute;

  top:3.5%;
  left:5%;
  right:5%;

  text-shadow:0 2px 15px #0007;
}

.journey .brand-ornament {
  display:flex;
  align-items:center;
  justify-content:center;
  gap:14px;
}

.journey .brand-ornament::before,
.journey .brand-ornament::after {
  content:"";

  height:1px;
  width:15%;

  background:
    linear-gradient(
      90deg,
      transparent,
      #e3c58d
    );
}

.journey .brand-ornament::after {
  transform:rotate(180deg);
}

.journey .threshold-brand-jp {
  color:#e8c98c;

  font-family:
    "Yu Mincho",
    "Hiragino Mincho ProN",
    Georgia,
    serif;

  font-size:clamp(20px,4.8vw,32px);
  letter-spacing:.1em;
  line-height:1.4;
}

.journey .threshold-brand-en {
  margin:5px 0 0;

  color:#e7c994;

  font-family:system-ui,sans-serif;

  font-size:11px;
  letter-spacing:.4em;
}

.journey .threshold-brand h1 {
  margin:9px 0 7px;

  color:#f2eadc;

  font-family:Georgia,serif;
  font-weight:normal;

  font-size:clamp(27px,6vw,42px);
  line-height:1.12;
}

.journey .threshold-motto {
  color:#dfc79d;

  font-family:system-ui,sans-serif;

  font-size:clamp(8px,1.9vw,10px);
  letter-spacing:.2em;
}

/* =======================================
   MIDDLE PROPOSITION — ROADWAY

   The photographic gate occupies
   the unobstructed space above this.
   ======================================= */

.journey .threshold-proposition {
  position:absolute;

  top:43%;
  left:7%;
  right:7%;

  color:#f4e8d4;

  text-shadow:0 2px 15px #0009;
}

.journey .threshold-proposition h2 {
  margin:0;

  font-family:Georgia,serif;
  font-style:italic;
  font-weight:normal;

  font-size:clamp(23px,5vw,34px);
  line-height:1.16;
}

.journey .threshold-rule {
  width:44px;
  height:1px;

  margin:12px auto;

  background:#dfbe80;

  box-shadow:
    0 0 10px #d6b77d44;
}

.journey .threshold-study {
  color:#eadbc1;

  font-family:system-ui,sans-serif;

  font-size:10px;
  letter-spacing:.29em;
}

/* =======================================
   LOWER REGISTRATION — MIST

   Real authentication buttons.
   ======================================= */

.journey .threshold-registration {
  position:absolute;

  top:57%;
  left:10%;
  right:10%;

  max-width:420px;

  margin:auto;

  text-shadow:0 2px 12px #0008;

  animation:
    threshold-content 1s ease both;
}

.journey .threshold-registration h2 {
  margin:0 0 8px;

  color:#f2d8a6;

  font-family:Georgia,serif;
  font-weight:normal;

  font-size:clamp(24px,5vw,34px);
  line-height:1.15;
}

.journey .gate-description {
  max-width:330px;

  margin:0 auto 13px;

  color:#eeeaf0;

  font-family:system-ui,sans-serif;

  font-size:12px;
  letter-spacing:.035em;
  line-height:1.55;
}

.journey .auth-buttons {
  display:grid;

  width:100%;
  max-width:370px;

  gap:10px;

  margin:0 auto;
}

.journey .auth-button {
  position:relative;

  display:flex;
  align-items:center;
  justify-content:center;

  width:100%;
  min-height:43px;

  padding:11px 12px 11px 44px;

  border:1px solid #e1c18a;
  border-radius:8px;

  background:rgba(14,27,44,.66);

  color:#f3eee8;

  font-family:system-ui,sans-serif;

  font-size:10px;
  font-weight:500;
  letter-spacing:.15em;

  box-shadow:
    0 4px 18px #0002;

  transition:
    background .2s,
    box-shadow .2s;
}

.journey .auth-button svg {
  position:absolute;

  left:15px;

  width:21px;
  height:21px;

  color:#e4c18a;
}

.journey .auth-button.email {
  background:
    linear-gradient(
      180deg,
      #e5c58d,
      #bd985e
    );

  color:#111c2b;

  font-weight:650;

  box-shadow:
    inset 0 1px 0 #ffffff50,
    0 4px 18px #0003;
}

.journey .auth-button.email svg {
  color:#111c2b;
}

.journey .auth-button:hover {
  background:rgba(36,51,73,.88);

  box-shadow:
    0 0 18px #d5b47720;
}

.journey .auth-button.email:hover {
  background:
    linear-gradient(
      180deg,
      #f0d49e,
      #cba56d
    );
}

.journey .auth-button:disabled {
  opacity:.65;
}

.journey .gate-fine {
  color:#d0d7e2;
  font-family:system-ui,sans-serif;
  font-size:9px;
  margin:11px 0 5px;
}

.journey .public-link {
  color:#c5cfde;
  font-size:10px;
  text-decoration:underline;
}

.journey .threshold-registration .error {
  margin:8px 0;
  color:#ffd0bd;
  font-size:12px;
}

/* Threshold close control */

.journey .gate-close {
  position:fixed;

  top:max(10px,env(safe-area-inset-top));
  right:14px;

  z-index:5;

  padding:4px 12px;

  border:0;
  background:transparent;

  color:#e8eaf1;

  font-size:26px;

  text-shadow:0 2px 10px #000;
}

/* =======================================
   RESPONSIVE PHOTOGRAPHIC PRESENTATION

   Preserve the vertical composition
   while extending the atmosphere
   across tablets and desktop screens.
   ======================================= */

@media (min-aspect-ratio:3/4) {

  .journey .threshold-picture {
    mask-image:
      linear-gradient(
        90deg,
        transparent,
        black 7%,
        black 93%,
        transparent
      );

    -webkit-mask-image:
      linear-gradient(
        90deg,
        transparent,
        black 7%,
        black 93%,
        transparent
      );
  }

}

@media (min-height:950px) {

  .journey .threshold-brand h1 {
    font-size:44px;
  }

  .journey .threshold-brand-jp {
    font-size:33px;
  }

  .journey .threshold-brand-en {
    font-size:12px;
    margin-top:8px;
  }

  .journey .threshold-motto {
    font-size:11px;
  }

  .journey .threshold-proposition h2 {
    font-size:36px;
  }

  .journey .threshold-registration h2 {
    font-size:36px;
  }

  .journey .gate-description {
    font-size:14px;
    margin-bottom:16px;
  }

  .journey .auth-buttons {
    gap:12px;
  }

  .journey .auth-button {
    min-height:52px;
    font-size:12px;
  }

  .journey .gate-fine {
    font-size:10px;
  }

}

/* Compact phones */

@media (max-width:380px) {

  .journey .threshold-brand h1 {
    font-size:26px;
  }

  .journey .threshold-brand-jp {
    font-size:22px;
  }

  .journey .threshold-registration {
    left:8%;
    right:8%;
  }

  .journey .auth-button {
    letter-spacing:.1em;
  }

}

/* =======================================
   STAGE 3 — DIGITAL HOLY CITY
   ======================================= */

.journey .city {
  max-width:960px;

  margin:auto;
  padding:22px 16px 38px;

  text-align:center;

  animation:
    threshold-reveal 1s ease both;
}

.journey .city h1 {
  color:var(--light);
}

.journey .city-field {
  width:min(100%,560px);
  margin:auto;
}

.journey .city-field aiki-musubi {
  display:block;
  width:100%;
}

/* Traditional red torii carousel */

.journey .gate-rail {
  position:relative;
  max-width:760px;
  margin:8px auto 18px;
}

.journey .gate-rail::before {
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

.journey .gate-track {
  position:relative;

  display:flex;
  gap:10px;

  overflow-x:auto;

  scroll-snap-type:x mandatory;

  padding:8px 2px 12px;

  scrollbar-width:thin;
}

.journey .gate-card {
  flex:0 0 clamp(115px,23vw,155px);

  min-width:0;

  scroll-snap-align:start;

  padding:8px 5px;

  border:1px solid transparent;
  border-radius:10px;

  background:transparent;

  color:var(--muted);
}

.journey .gate-card[aria-pressed="true"] {
  border-color:#9e8050;
  color:var(--light);
  background:#10182a;
}

.journey .red-gate {
  display:block;

  width:90%;
  max-width:115px;

  margin:0 auto 4px;

  filter:
    drop-shadow(0 0 8px #d04f3826);
}

.journey .gate-card[aria-pressed="true"]
.red-gate {
  filter:
    drop-shadow(0 0 12px #ef675e70);
}

.journey .gate-card span {
  display:block;
  font-size:12px;
}

.journey .gate-card .gate-jp {
  font-size:19px;
  color:var(--light);
}

.journey .rail-controls {
  display:flex;
  justify-content:center;
  align-items:center;

  gap:18px;
}

.journey .rail-controls button {
  padding:4px 13px;
}

.journey .city-actions {
  max-width:480px;
  margin:20px auto 0;
}

.journey .city-actions button,
.journey .city-actions a {
  display:block;
  width:100%;
  margin-top:8px;
}

/* =======================================
   EDITORIAL DISCOVERY
   ======================================= */

.journey .inner {
  padding:32px 20px 48px;
}

.journey .panel {
  max-width:520px;
  margin:auto;
}

.journey .fine {
  color:var(--muted);
}

/* =======================================
   TRANSITIONS
   ======================================= */

@keyframes threshold-reveal {
  from {opacity:0;}
  to {opacity:1;}
}

@keyframes threshold-content {
  from {
    opacity:0;
    transform:translateY(8px);
  }

  to {
    opacity:1;
    transform:translateY(0);
  }
}

@media (prefers-reduced-motion:reduce) {

  .journey *,
  .journey *::before,
  .journey *::after {

    animation-duration:.01ms!important;
    scroll-behavior:auto!important;

  }

}

`;

/* =========================================
   APPLICATION
   ========================================= */

function Journey() {

  const account = useActiveAccount();
  const wallet = useActiveWallet();

  const reconnecting = useIsAutoConnecting();

  const {
    connect,
    isConnecting
  } = useConnectModal();

  const { disconnect } = useDisconnect();

  const signedIn = Boolean(
    client &&
    account &&
    wallet?.id === wallets[0].id
  );

  const busy = reconnecting || isConnecting;

  const [stage,setStage] = useState("arrival");
  const [language,setLanguage] = useState("en");
  const [gateOpen,setGateOpen] = useState(false);
  const [ready,setReady] = useState(false);
  const [connecting,setConnecting] = useState(false);
  const [error,setError] = useState("");
  const [choice,setChoice] = useState(readDiscovery);
  const [article,setArticle] = useState(0);
  const [gateIndex,setGateIndex] = useState(0);

  const marker = useRef(null);
  const discoverButton = useRef(null);
  const gateButton = useRef(null);
  const rail = useRef(null);

  const pending = useRef(false);
  const armed = useRef(true);

  const selected =
    choice === null ? null : paths[choice];

  const gate = gates[gateIndex];

  const t = (en,ja) =>
    language === "en" ? en : ja;

  /* =======================================
     LOAD LANDING FIRST
     ======================================= */

  useEffect(() => {

    let active = true;

    const image = new Image();

    const pageLoaded = new Promise(resolve => {

      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener(
          "load",
          resolve,
          {once:true}
        );
      }

    });

    const imageLoaded = new Promise(resolve => {

      image.onload = resolve;
      image.onerror = resolve;
      image.src = HERO;

    });

    Promise.all([
      pageLoaded,
      imageLoaded
    ]).then(() => {

      if (!active) return;

      setReady(true);

      const thresholdImage = new Image();

      thresholdImage.src = GATE_ART;

    });

    return () => {
      active = false;
    };

  },[]);

  function enterCity() {

    setGateOpen(false);
    setError("");
    setStage("city");

  }

  function requestEntry() {

    if (!ready) return;

    armed.current = false;

    if (signedIn) {
      enterCity();
    } else {
      setError("");
      setGateOpen(true);
    }

  }

  /* =======================================
     SCROLL-TRIGGERED THRESHOLD
     ======================================= */

  useEffect(() => {

    if (
      !ready ||
      stage !== "arrival" ||
      gateOpen ||
      connecting
    ) return;

    let previousY = window.scrollY;

    function onScroll() {

      const y = window.scrollY;
      const down = y > previousY;

      previousY = y;

      if (y < 5) {
        armed.current = true;
      }

      if (
        down &&
        armed.current &&
        !pending.current &&
        marker.current &&
        marker.current.getBoundingClientRect().top
          <= window.innerHeight - 20
      ) {
        requestEntry();
      }

    }

    window.addEventListener(
      "scroll",
      onScroll,
      {passive:true}
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );
    };

  },[
    ready,
    stage,
    gateOpen,
    connecting,
    signedIn
  ]);

  /* Successful Thirdweb connection */

  useEffect(() => {

    if (gateOpen && signedIn) {
      enterCity();
    }

  },[gateOpen,signedIn]);

  useEffect(() => {

    if (stage !== "arrival") {
      window.scrollTo(0,0);
    }

  },[stage]);

  /* Lock background while overlay is open */

  useEffect(() => {

    if (!gateOpen || connecting) return;

    const old = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    gateButton.current?.focus({
      preventScroll:true
    });

    function key(e) {

      if (e.key === "Escape") {
        closeGate();
      }

    }

    window.addEventListener("keydown",key);

    return () => {

      document.body.style.overflow = old;

      window.removeEventListener(
        "keydown",
        key
      );

    };

  },[gateOpen,connecting]);

  function closeGate() {

    if (pending.current) return;

    setGateOpen(false);
    setError("");

    armed.current = true;

    window.scrollTo(0,0);

    discoverButton.current?.focus({
      preventScroll:true
    });

  }

  function returnToEntrance() {

    setStage("arrival");
    setGateOpen(false);
    setError("");

    armed.current = true;

    window.scrollTo(0,0);

  }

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

  /* =======================================
     THIRDWEB — INDIVIDUAL AUTH METHODS
     ======================================= */

  async function signIn(method) {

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

    if (busy || pending.current) return;

    pending.current = true;

    setConnecting(true);
    setError("");

    try {

      const selectedWallet = inAppWallet({

        auth: {
          options:[method]
        }

      });

      await connect({

        client,

        wallets:[selectedWallet],

        appMetadata,

        showAllWallets:false,
        setActive:true,

        title:"Enter the Holy City",

        titleIcon:
          "/assets/seito-mon.png",

        size:"compact",
        theme:"dark"

      });

    } catch {

      setError(
        "Sign-in was cancelled or could not be completed. Please try again."
      );

    } finally {

      pending.current = false;

      setConnecting(false);

    }

  }

  function signOut() {

    if (wallet) {
      disconnect(wallet);
    }

    setChoice(null);
    setArticle(0);
    setGateIndex(0);

    returnToEntrance();

    try {

      sessionStorage.removeItem(STORAGE);

    } catch {}

  }

  function selectGate(i) {
    setGateIndex(i);
  }

  function moveRail(direction) {

    rail.current?.scrollBy({

      left:direction*250,

      behavior:window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth"

    });

  }

  function header(arrival) {

    return (

      <header className="original-header">

        <a
          href="/app/budokai2.html"
          onClick={e=>{

            e.preventDefault();
            returnToEntrance();

          }}
        >

          <div className="brand-jp">
            聖都合気武道会
          </div>

          <div className="brand-en">
            HOLY CITY BUDŌKAI
          </div>

        </a>

        {arrival ? (

          <div className="header-actions">

            <button
              onClick={()=>
                setLanguage(
                  language==="en"?"ja":"en"
                )
              }
            >
              {language==="en"?"日本語":"EN"}
            </button>

            <button
              onClick={requestEntry}
              disabled={!ready}
            >
              {t("ACCOUNT","会員")}
            </button>

          </div>

        ) : (

          <button
            className="quiet"
            onClick={signOut}
          >
            Sign out
          </button>

        )}

      </header>

    );

  }

  /* =======================================
     RENDER
     ======================================= */

  return (

    <div className="journey">

      <style>{styles}</style>

      {client && (

        <AutoConnect
          client={client}
          wallets={wallets}
          appMetadata={appMetadata}
          timeout={15000}
        />

      )}

      {stage === "arrival" ? (

        <>

          {/* STAGE 1 — RAVENEL BRIDGE */}

          <div className="arrival">

            {header(true)}

            <section className="ravenel-hero">

              <div className="hero-content">

                <div className="eyebrow">
                  CHARLESTON · SOUTH CAROLINA
                </div>

                <div className="kanji">
                  聖都合気武道会
                </div>

                <h1>
                  HOLY CITY BUDŌKAI
                </h1>

                <p>

                  {t(
                    "Charleston’s Japanese Martial Arts Teachers’ Guild and Budō Society",
                    "チャールストンにおける日本武道の指導者と修行者の文化共同体"
                  )}

                </p>

                <div className="invitation">

                  {t(
                    "Participate in the Founding Days.",
                    "創立の日々に参画する。"
                  )}

                </div>

                <button
                  ref={discoverButton}
                  className="discover"
                  disabled={!ready}
                  onClick={requestEntry}
                >

                  {t(
                    "DISCOVER YOUR OPPORTUNITY",
                    "参画のご案内"
                  )}

                </button>

              </div>

            </section>

            <div
              className="scroll-hint"
              aria-hidden="true"
            >
              ﹀
            </div>

          </div>

          <section
            className="threshold-marker"
            ref={marker}
          >

            <p className="eyebrow">

              {t(
                "Continue your discovery",
                "参画のご案内"
              )}

            </p>

            <a href="/app/budokai.html">

              {t(
                "About the Society",
                "武道会について"
              )}

            </a>

          </section>

        </>

      ) : (

        <>

          {header(false)}

          {!signedIn ? (

            <main className="inner">

              <section className="panel">

                <h1>
                  Continue your discovery
                </h1>

                <button
                  className="primary wide"
                  onClick={()=>setGateOpen(true)}
                >
                  Sign in
                </button>

              </section>

            </main>

          ) : stage === "city" ? (

            /* STAGE 3 — DIGITAL HOLY CITY */

            <main className="city">

              <p className="eyebrow">
                聖都 · HOLY CITY
              </p>

              <div className="city-field">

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

              <p className="fine">
                Choose where you wish to begin.
              </p>

              <div className="gate-rail">

                <div
                  className="gate-track"
                  ref={rail}
                  aria-label="Institutional entrances"
                >

                  {gates.map((g,i)=>(

                    <button
                      key={g.en}
                      className="gate-card"
                      aria-pressed={i===gateIndex}
                      onClick={()=>selectGate(i)}
                    >

                      <RedTorii/>

                      <span className="gate-jp">
                        {g.jp}
                      </span>

                      <span>
                        {g.en}
                      </span>

                    </button>

                  ))}

                </div>

              </div>

              <div className="rail-controls">

                <button
                  onClick={()=>moveRail(-1)}
                  aria-label="Scroll gates left"
                >
                  ‹
                </button>

                <span className="fine">
                  Explore the entrances
                </span>

                <button
                  onClick={()=>moveRail(1)}
                  aria-label="Scroll gates right"
                >
                  ›
                </button>

              </div>

              <div className="city-actions">

                <p className="eyebrow">
                  {gate.jp} · {gate.en}
                </p>

                {gate.options?.map(i=>(

                  <button
                    key={i}
                    onClick={()=>choose(i)}
                  >
                    {paths[i].label} ›
                  </button>

                ))}

                {gate.href && (

                  <a
                    className="action"
                    href={gate.href}
                  >
                    Explore {gate.en}
                  </a>

                )}

                {selected && (

                  <button
                    className="quiet"
                    onClick={()=>setStage("post")}
                  >
                    Resume my discovery
                  </button>

                )}

                <button
                  className="quiet"
                  onClick={returnToEntrance}
                >
                  Return to the entrance
                </button>

              </div>

            </main>

          ) : selected && (

            /* PERSONAL EDITORIAL DISCOVERY */

            <main className="inner">

              <section className="panel">

                <p className="eyebrow">
                  Your discovery
                </p>

                <article
                  className="post"
                  aria-live="polite"
                >

                  <div className="jp">
                    {selected.jp}
                  </div>

                  <h1>

                    {article===0
                      ? selected.title
                      : selected.next}

                  </h1>

                  <p>

                    {article===0
                      ? selected.intro
                      : selected.detail}

                  </p>

                </article>

                <div className="steps">

                  <button
                    aria-label="Previous post"
                    disabled={article===0}
                    onClick={()=>setArticle(0)}
                  >
                    ‹
                  </button>

                  <span className="fine">
                    {article+1} / 2
                  </span>

                  <button
                    aria-label="Next post"
                    disabled={article===1}
                    onClick={()=>setArticle(1)}
                  >
                    ›
                  </button>

                </div>

                {article===0 ? (

                  <button
                    className="primary wide"
                    onClick={()=>setArticle(1)}
                  >
                    Continue your discovery
                  </button>

                ) : (

                  <a
                    className="action primary wide"
                    href={selected.link}
                  >
                    {selected.action}
                  </a>

                )}

                <button
                  className="quiet"
                  onClick={()=>setStage("city")}
                >
                  Discover another interest
                </button>

                <p className="fine">
                  Your interests do not confer
                  membership or rank.
                </p>

              </section>

            </main>

          )}

        </>

      )}

      {/* ===================================
          STAGE 2 — PHOTOGRAPHIC THRESHOLD

          All typography and buttons
          are rendered over the artwork.
          =================================== */}

      {gateOpen && !connecting && (

        <div
          className="gate-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
        >

          <div
            className="threshold-atmosphere"
            aria-hidden="true"
          />

          <button
            className="gate-close"
            aria-label="Close registration"
            onClick={closeGate}
          >
            ×
          </button>

          <div className="threshold-scene">

            <div
              className="threshold-picture"
              aria-hidden="true"
            />

            <div
              className="threshold-shading"
              aria-hidden="true"
            />

            {/* BRANDING — OPEN SKY */}

            <div className="threshold-brand">

              <div className="brand-ornament">

                <div className="threshold-brand-jp">
                  聖都合気武道会
                </div>

              </div>

              <div className="threshold-brand-en">
                SEITO-RYŪ
              </div>

              <h1>
                Holy City Budōkai
              </h1>

              <div className="threshold-motto">

                {t(
                  "TRADITION · DISCIPLINE · COMMUNITY",
                  "伝統 · 修養 · 共同体"
                )}

              </div>

            </div>

            {/* PHOTOGRAPHIC GATE
                Left entirely unobstructed */}

            {/* PROPOSITION — ROADWAY */}

            <div className="threshold-proposition">

              <h2>

                {language==="en" ? (

                  <>
                    A Budōkai for
                    <br/>
                    Modern Tradition
                  </>

                ) : (

                  "現代に生きる伝統の武道会"

                )}

              </h2>

              <div className="threshold-rule"/>

              <div className="threshold-study">

                {t(
                  "STUDY · TRAIN · BELONG",
                  "学び · 稽古 · 結び"
                )}

              </div>

            </div>

            {/* REGISTRATION — MIST */}

            <section className="threshold-registration">

              <h2 id="gate-title">

                {t(
                  "Enter through the gate",
                  "聖都への参画"
                )}

              </h2>

              <p className="gate-description">

                {t(
                  "You’ve reached the threshold. Sign in to continue exploring the Holy City Budōkai.",
                  "聖都合気武道会への参画を続けるにはサインインしてください。"
                )}

              </p>

              <div className="auth-buttons">

                <button
                  ref={gateButton}
                  className="auth-button email"
                  disabled={busy}
                  onClick={()=>signIn("email")}
                >

                  <EmailIcon/>

                  {busy
                    ? "CONNECTING…"
                    : t(
                        "SIGN IN WITH EMAIL",
                        "メールでサインイン"
                      )}

                </button>

                <button
                  className="auth-button"
                  disabled={busy}
                  onClick={()=>signIn("google")}
                >

                  <GoogleIcon/>

                  {t(
                    "CONTINUE WITH GOOGLE",
                    "Googleで続ける"
                  )}

                </button>

                <button
                  className="auth-button"
                  disabled={busy}
                  onClick={()=>signIn("passkey")}
                >

                  <PasskeyIcon/>

                  {t(
                    "SIGN IN WITH PASSKEY",
                    "パスキーでサインイン"
                  )}

                </button>

              </div>

              {error && (

                <p
                  className="error"
                  role="alert"
                >
                  {error}
                </p>

              )}

              <div className="gate-fine">

                {t(
                  "Free account · No membership commitment",
                  "無料アカウント · 入会義務なし"
                )}

              </div>

              <a
                className="public-link"
                href="/app/budokai.html"
              >

                {t(
                  "Public information",
                  "武道会について"
                )}

              </a>

            </section>

          </div>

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
