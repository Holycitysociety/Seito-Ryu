
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createThirdwebClient } from "thirdweb";
import {
  ThirdwebProvider, AutoConnect, useActiveAccount, useActiveWallet,
  useConnectModal, useIsAutoConnecting, useDisconnect
} from "thirdweb/react";
import { inAppWallet } from "thirdweb/wallets";
import "../shared/aiki-musubi.js";

/* SEITO — Budokai 2 / R04: photographic threshold */
const clientId = import.meta.env.VITE_THIRDWEB_CLIENT_ID;
const client = clientId ? createThirdwebClient({ clientId }) : null;
const wallets = [inAppWallet({ auth: { options: ["email", "google", "passkey"] } })];
const appMetadata = {
  name: "Seito-ryū", description: "Ki Musubi · Ki Kōen Wallet",
  url: window.location.origin,
  logoUrl: window.location.origin + "/assets/seito-mon.png"
};

const HERO = "/assets/Charleston-hero.jpg";
const GATE_ART = "/assets/budokai-threshold.webp";
const STORAGE = "seito-budokai2-discovery";

const paths = [
  {
    label:"I want to learn",
    jp:"稽古",
    title:"A different approach to learning",
    intro:"Martial education begins with a foundation of etiquette, safe practice and understanding.",
    next:"Discover the founding community",
    detail:"Our educational undertaking brings together structured learning, small cohorts and personal cultivation.",
    link:"/app/budokai.html",
    action:"Explore the Society"
  },
  {
    label:"I already practise",
    jp:"稽古帳",
    title:"Record what you practice",
    intro:"How much of what you learn in a class remains with you years later?",
    next:"A lifetime of learning",
    detail:"Begin a personal journal of practice and reflection with Keikochō, irrespective of your school or affiliation.",
    link:"/app/keikocho.html",
    action:"Open Keikochō"
  },
  {
    label:"I teach",
    jp:"指導",
    title:"Cultivating martial education",
    intro:"What might become possible if teachers could share their knowledge without abandoning their traditions?",
    next:"The founding community",
    detail:"Explore educational collaboration and the formation of the Holy City Budō Society.",
    link:"/app/#instructors",
    action:"Explore instructor participation"
  },
  {
    label:"I am interested in research",
    jp:"実験場",
    title:"The Jikkenjō",
    intro:"What knowledge might be recovered through comparative study of Japanese martial traditions?",
    next:"A continuing inquiry",
    detail:"Explore collaborative research, documentation and inquiry across Japanese martial traditions.",
    link:"/app/experience.html#jikkenjo",
    action:"Explore the Jikkenjō"
  },
  {
    label:"I wish to support the undertaking",
    jp:"気後援",
    title:"The Founding Days",
    intro:"What does it take to establish a living institution of martial education and culture?",
    next:"The fruits of patronage",
    detail:"Discover the community and educational undertaking that founding patronage could help sustain.",
    link:"/app/#patrons",
    action:"Explore patronage"
  }
];

const gates = [
  {jp:"武道会", en:"Budōkai", options:[0,2]},
  {jp:"聖都流", en:"Seito-ryū", href:"/app/experience.html#seitoryu"},
  {jp:"実験場", en:"Jikkenjō", options:[3]},
  {jp:"武道工房", en:"Kōbō", href:"/app/experience.html#kobo"},
  {jp:"稽古帳", en:"Keikochō", options:[1]},
  {jp:"気後援会", en:"Ki Kōenkai", options:[4]}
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
   STAGE 2
   Original photographic artwork.
   No SVG recreation of Charleston gate.
   ========================================= */

function ThresholdArtwork() {
  return (
    <img
      className="threshold-art"
      src={GATE_ART}
      width="864"
      height="830"
      alt="Holy City Budōkai: the Charleston bridge-inspired gate at dusk, with a tree-lined approach."
    />
  );
}


/* =========================================
   STAGE 3
   Traditional vermilion torii.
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
   STYLES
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


/* STAGE 1 — RAVENEL ARRIVAL */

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

.journey .threshold-marker a,
.journey .public-link {
  color:var(--muted);
  font-size:12px;
}


/* STAGE 2 — PHOTOGRAPHIC THRESHOLD */

.journey .gate-overlay {
  position:fixed;
  inset:0;
  z-index:40;
  overflow:auto;
  overscroll-behavior:contain;
  display:flex;
  padding:18px 16px;

  background:rgba(3,7,17,.88);

  backdrop-filter:blur(8px);
  -webkit-backdrop-filter:blur(8px);

  animation:reveal .8s ease both;
}

.journey .gate-panel {
  position:relative;
  width:100%;
  max-width:560px;
  margin:auto;
  text-align:center;
  padding:12px 12px 20px;
  animation:rise .8s ease both;
}

.journey .gate-close {
  position:absolute;
  top:12px;
  right:12px;
  z-index:2;
  padding:4px 12px;
  border:0;
  color:#e5eaf3;
  font-size:24px;
  background:#071024b0;
}

.journey .threshold-art {
  display:block;
  width:min(100%,480px);
  height:auto;
  margin:0 auto;
  border-radius:10px;
}

.journey .gate-panel h2 {
  color:var(--light);
  font-size:clamp(25px,6vw,34px);
  margin:12px auto;
}

.journey .gate-description {
  max-width:330px;
  margin:8px auto 20px;
  color:var(--muted);
  font-size:15px;
}

.journey .gate-signin {
  width:100%;
  max-width:330px;
  background:var(--gold);
  color:var(--night);
  padding:16px;
  letter-spacing:.09em;
}

.journey .auth-options {
  color:var(--gold);
  font-size:10px;
  letter-spacing:.14em;
  margin-top:15px;
}

.journey .gate-fine {
  color:var(--muted);
  font-size:11px;
  margin:15px 0 8px;
}


/* STAGE 3 — DIGITAL HOLY CITY */

.journey .city {
  max-width:960px;
  margin:auto;
  padding:22px 16px 38px;
  text-align:center;
  animation:reveal 1s ease both;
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
  background:transparent;
  border-radius:10px;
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
  filter:drop-shadow(0 0 8px #d04f3826);
}

.journey .gate-card[aria-pressed="true"] .red-gate {
  filter:drop-shadow(0 0 12px #ef675e70);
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


/* TRANSITIONS */

@keyframes reveal {
  from { opacity:0; }
  to { opacity:1; }
}

@keyframes rise {
  from {
    opacity:0;
    transform:translateY(25px);
  }
  to {
    opacity:1;
    transform:translateY(0);
  }
}

@media(prefers-reduced-motion:reduce) {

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

  const {disconnect} = useDisconnect();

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


  /* Wait for original landing to load */

  useEffect(() => {

    let active = true;

    const image = new Image();

    const pageLoaded = new Promise(resolve => {

      if(document.readyState === "complete") {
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

      if(active) setReady(true);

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

    if(!ready) return;

    armed.current = false;

    if(signedIn) {

      enterCity();

    } else {

      setError("");
      setGateOpen(true);

    }

  }


  /* Scroll-triggered threshold */

  useEffect(() => {

    if(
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

      if(y < 5) armed.current = true;

      if(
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

    if(gateOpen && signedIn) {

      enterCity();

    }

  },[gateOpen,signedIn]);


  useEffect(() => {

    if(stage !== "arrival") {

      window.scrollTo(0,0);

    }

  },[stage]);


  /* Lock landing behind threshold */

  useEffect(() => {

    if(!gateOpen || connecting) return;

    const old = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    gateButton.current?.focus({
      preventScroll:true
    });

    function key(e) {

      if(e.key === "Escape") closeGate();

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

    if(pending.current) return;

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


  /* Real Thirdweb authentication */

  async function signIn() {

    if(signedIn) {

      enterCity();
      return;

    }

    if(!client) {

      setError(
        "Sign-in is temporarily unavailable."
      );

      return;

    }

    if(busy || pending.current) return;

    pending.current = true;

    setConnecting(true);
    setError("");

    try {

      await connect({

        client,
        wallets,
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

    if(wallet) disconnect(wallet);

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

          {/* STAGE 1: ORIGINAL RAVENEL LANDING */}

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

            /* STAGE 3: DIGITAL HOLY CITY */

            <main className="city">

              <p className="eyebrow">

                聖都 · HOLY CITY

              </p>


              {/* Original shared visualization */}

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


              {/* Traditional red torii carousel */}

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
          STAGE 2
          PHOTOGRAPHIC SIGN-IN THRESHOLD

          Uses the supplied artwork.
          No silver SVG.
          No plasma visualization.
          =================================== */}

      {gateOpen && !connecting && (

        <div
          className="gate-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
        >

          <div className="gate-panel">

            <button
              className="gate-close"
              aria-label="Close registration"
              onClick={closeGate}
            >

              ×

            </button>


            {/* APPROVED PHOTOGRAPHIC ARTWORK */}

            <ThresholdArtwork/>


            {/* FUNCTIONAL REGISTRATION */}

            <h2 id="gate-title">

              {t(
                "Enter the Holy City",
                "聖都への参画"
              )}

            </h2>

            <p className="gate-description">

              {t(
                "Sign in to continue your discovery.",
                "参画を続けるにはサインインしてください。"
              )}

            </p>

            <button
              ref={gateButton}
              className="gate-signin"
              disabled={busy}
              onClick={signIn}
            >

              {busy
                ? "Connecting…"
                : "CONTINUE · 結び"}

            </button>

            <div className="auth-options">

              EMAIL · GOOGLE · PASSKEY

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

              Free account · No membership commitment

            </div>

            <a
              className="public-link"
              href="/app/budokai.html"
            >

              Public information

            </a>

          </div>

        </div>

      )}

    </div>

  );

}


/* APPLICATION MOUNT */

createRoot(
  document.getElementById("root")
).render(

  <ThirdwebProvider>

    <Journey/>

  </ThirdwebProvider>

);
