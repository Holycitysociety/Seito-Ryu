
import React, {
  useState,
  useEffect,
  useRef
} from "react";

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
   Refinement 01
   Ravenel arrival / Bridge Torii threshold
   ========================================= */

const clientId =
  import.meta.env.VITE_THIRDWEB_CLIENT_ID;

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
  logoUrl:
    window.location.origin +
    "/assets/seito-mon.png"
};

const HERO_IMAGE = "/assets/Charleston-hero.jpg";

const STORAGE_KEY =
  "seito-budokai2-discovery";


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
      "Explore our approach to educational collaboration and the formation of the Holy City Budō Society.",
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
    link: "/app/budokai.html",
    action: "Explore the Society"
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

function readDiscovery() {
  try {
    const stored =
      sessionStorage.getItem(STORAGE_KEY);

    if (stored === null) return null;

    const value = Number(stored);

    return Number.isInteger(value) &&
      value >= 0 &&
      value < paths.length
      ? value
      : null;
  } catch {
    return null;
  }
}


/* =========================================
   CHARLESTON BRIDGE TORII
   Straight pillars
   Angular lintel
   Raised crossmember
   ========================================= */

function BridgeTorii() {
  return (
    <svg
      className="bridge-torii"
      viewBox="0 0 320 265"
      aria-hidden="true"
    >
      <defs>

        <linearGradient id="bridge-lintel">
          <stop
            offset="0%"
            stopColor="#8d8c77"
          />
          <stop
            offset="50%"
            stopColor="#cdb38b"
          />
          <stop
            offset="100%"
            stopColor="#a77e65"
          />
        </linearGradient>

        <linearGradient id="bridge-left">
          <stop
            offset="0%"
            stopColor="#777d70"
          />
          <stop
            offset="100%"
            stopColor="#b7b29a"
          />
        </linearGradient>

        <linearGradient id="bridge-right">
          <stop
            offset="0%"
            stopColor="#bc9980"
          />
          <stop
            offset="100%"
            stopColor="#89624f"
          />
        </linearGradient>

        <linearGradient
          id="bridge-crossmember"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#b9ad92"
          />
          <stop
            offset="100%"
            stopColor="#797a6e"
          />
        </linearGradient>

      </defs>

      {/* Raised horizontal crossmember */}

      <rect
        x="101"
        y="76"
        width="118"
        height="19"
        fill="url(#bridge-crossmember)"
      />

      {/* Straight architectural pillars */}

      <path
        d="M80 43 H101 V250 H80 Z"
        fill="url(#bridge-left)"
      />

      <path
        d="M219 43 H240 V250 H219 Z"
        fill="url(#bridge-right)"
      />

      {/* Angular bridge lintel */}

      <path
        d="
          M35 22
          H285
          V38
          L240 51
          H80
          L35 38
          Z
        "
        fill="url(#bridge-lintel)"
        stroke="#d5b68c"
        strokeWidth=".7"
      />

      {/* Architectural shadow */}

      <path
        d="M35 38 L80 51 H240 L285 38"
        fill="none"
        stroke="#3c352f"
        strokeWidth="3"
        opacity=".65"
      />

      <path
        d="M101 95 H219"
        stroke="#37382e"
        strokeWidth="3"
        opacity=".7"
      />

      {/* Fine illuminated edges */}

      <path
        d="M80 52 V250 M240 52 V250"
        fill="none"
        stroke="#e5c78f"
        strokeWidth=".6"
        opacity=".65"
      />

    </svg>
  );
}


/* =========================================
   VISUAL STYLES
   Isolated to Budokai 2
   ========================================= */

const styles = `

  .journey {
    --night: #071024;
    --gold: #c8a96b;
    --light: #ffe3a0;
    --ivory: #eee7d8;
    --muted: #a8b2c6;
    --line: #303b50;

    background: var(--night);
    color: var(--ivory);
    font-family: Georgia, "Yu Mincho", serif;
    min-height: 100svh;
  }

  .journey .arrival {
    min-height: 100svh;
    display: flex;
    flex-direction: column;
  }

  .journey .original-header {
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid var(--line);
  }

  .journey .brand-jp {
    font-size: 21px;
    color: var(--light);
  }

  .journey .brand-en {
    color: var(--gold);
    font-size: 9px;
    letter-spacing: .16em;
    margin-top: 7px;
  }

  .journey .original-header a {
    text-decoration: none;
    color: inherit;
  }

  .journey .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .journey .header-actions button {
    border-radius: 0;
    font-size: 11px;
    padding: 9px;
  }

  .journey .ravenel-hero {
    position: relative;
    flex: 1;
    min-height: 420px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 45px 24px;

    background:
      linear-gradient(
        180deg,
        #07102465,
        #071024b0 65%,
        #071024
      ),
      url("/assets/Charleston-hero.jpg")
      center center / cover no-repeat,
      #142644;
  }

  .journey .hero-content {
    width: 100%;
    max-width: 740px;
  }

  .journey .ravenel-hero .kanji {
    font-size: clamp(30px, 7vw, 57px);
    letter-spacing: .07em;
    color: var(--light);
    text-shadow: 0 2px 20px #000;
  }

  .journey .ravenel-hero h1 {
    font-size: clamp(24px, 5vw, 36px);
    letter-spacing: .09em;
    margin: 18px 0;
  }

  .journey .ravenel-hero p {
    color: var(--ivory);
    max-width: 550px;
    margin: 15px auto;
    font-size: 14px;
    line-height: 1.9;
  }

  .journey .eyebrow {
    color: var(--gold);
    font-size: 10px;
    letter-spacing: .18em;
    text-transform: uppercase;
    line-height: 1.7;
  }

  .journey .invitation {
    color: var(--light);
    font-style: italic;
    font-size: 19px;
    margin: 28px 0;
  }

  .journey .discover {
    background: var(--gold);
    color: var(--night);
    font-size: 11px;
    letter-spacing: .12em;
    padding: 15px 22px;
    border-radius: 0;
  }

  .journey .scroll-hint {
    text-align: center;
    color: var(--gold);
    padding: 12px;
    font-size: 23px;
    line-height: 1;
  }

  .journey .threshold-marker {
    min-height: 180px;
    padding: 35px 20px;
    text-align: center;
    background: var(--night);
  }

  .journey .threshold-marker a {
    color: var(--muted);
    font-size: 12px;
  }


  /* Registration overlay */

  .journey .gate-overlay {
    position: fixed;
    inset: 0;
    z-index: 40;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px 16px;

    background: rgba(3, 7, 17, .88);

    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);

    animation: gate-reveal .9s ease both;
  }

  .journey .gate-panel {
    position: relative;
    width: 100%;
    max-width: 450px;
    max-height: calc(100svh - 36px);
    overflow-y: auto;
    margin: auto;
    text-align: center;
    padding: 12px 8px 20px;
    animation: gate-rise .9s ease both;
  }

  .journey .gate-close {
    position: absolute;
    right: 4px;
    top: 4px;
    z-index: 5;
    border: none;
    font-size: 24px;
    padding: 4px 12px;
    color: var(--muted);
  }

  .journey .gate-visual {
    position: relative;
    width: 100%;
    max-width: 340px;
    height: clamp(220px, 39svh, 330px);
    margin: 6px auto;
    overflow: hidden;
  }

  .journey .musubi-field {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    overflow: hidden;
    opacity: .88;

    mask-image:
      radial-gradient(
        ellipse at center,
        black 35%,
        transparent 76%
      );

    -webkit-mask-image:
      radial-gradient(
        ellipse at center,
        black 35%,
        transparent 76%
      );
  }

  .journey .musubi-field aiki-musubi {
    display: block;
    width: 100%;
  }

  .journey .bridge-torii {
    position: absolute;
    inset: 0;
    margin: auto;
    width: 91%;
    height: 100%;

    filter:
      drop-shadow(
        0 0 15px rgba(211, 174, 110, .22)
      );

    animation: bridge-appear 1.4s ease both;
  }

  .journey .gate-panel h2 {
    margin: 10px auto 14px;
    font-size: clamp(25px, 6vw, 34px);
    font-weight: normal;
    color: var(--light);
  }

  .journey .gate-description {
    max-width: 330px;
    margin: 8px auto 20px;
    color: var(--muted);
    line-height: 1.7;
    font-size: 15px;
  }

  .journey .gate-signin {
    width: 100%;
    max-width: 330px;
    background: var(--gold);
    color: var(--night);
    padding: 16px;
    letter-spacing: .09em;
    font-weight: normal;
  }

  .journey .auth-options {
    color: var(--gold);
    font-size: 10px;
    letter-spacing: .14em;
    margin-top: 15px;
  }

  .journey .gate-fine {
    color: var(--muted);
    font-size: 11px;
    margin-top: 15px;
  }

  .journey .public-link {
    display: inline-block;
    margin: 10px;
    color: var(--muted);
    font-size: 12px;
    text-decoration: underline;
  }

  .journey .inner {
    padding: 32px 20px 48px;
  }

  .journey .panel {
    max-width: 520px;
    margin: auto;
  }

  .journey .choices button {
    border-color: var(--line);
    padding: 16px;
  }

  .journey .fine {
    color: var(--muted);
  }

  @keyframes gate-reveal {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes gate-rise {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes bridge-appear {
    from {
      opacity: 0;
      transform: scale(.96);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .journey *,
    .journey *::before,
    .journey *::after {
      animation-duration: .01ms !important;
      scroll-behavior: auto !important;
    }
  }

`;


/* =========================================
   PROGRESSIVE EXPERIENCE
   ========================================= */

function Journey() {

  const account = useActiveAccount();
  const wallet = useActiveWallet();

  const reconnecting =
    useIsAutoConnecting();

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

  const [stage, setStage] =
    useState("arrival");

  const [language, setLanguage] =
    useState("en");

  const [gateOpen, setGateOpen] =
    useState(false);

  const [ready, setReady] =
    useState(false);

  const [connecting, setConnecting] =
    useState(false);

  const [entryRequested, setEntryRequested] =
    useState(false);

  const [choice, setChoice] =
    useState(readDiscovery);

  const [article, setArticle] =
    useState(0);

  const [error, setError] =
    useState("");

  const marker = useRef(null);
  const gateButton = useRef(null);
  const discoverButton = useRef(null);

  const pending = useRef(false);
  const armed = useRef(true);

  const selected =
    choice === null ? null : paths[choice];

  const t = (en, ja) =>
    language === "en" ? en : ja;


  /* =======================================
     Allow the original page to load fully
     before enabling the scroll threshold.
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
          { once: true }
        );
      }
    });

    const imageLoaded = new Promise(resolve => {
      image.onload = resolve;
      image.onerror = resolve;
      image.src = HERO_IMAGE;
    });

    Promise.all([
      pageLoaded,
      imageLoaded
    ]).then(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
    };

  }, []);


  /* =======================================
     Scroll-triggered entrance.
     No automatic registration popup.
     ======================================= */

  useEffect(() => {

    if (
      !ready ||
      stage !== "arrival" ||
      gateOpen ||
      connecting ||
      entryRequested
    ) return;

    let previousY = window.scrollY;

    function onScroll() {

      const currentY = window.scrollY;

      const movingDown =
        currentY > previousY;

      previousY = currentY;

      if (currentY < 5) {
        armed.current = true;
      }

      if (
        !movingDown ||
        !armed.current ||
        pending.current ||
        !marker.current
      ) return;

      const threshold =
        marker.current.getBoundingClientRect();

      if (
        threshold.top <=
        window.innerHeight - 20
      ) {

        armed.current = false;

        if (signedIn) {
          enterExperience();
        } else {
          setError("");
          setGateOpen(true);
        }

      }

    }

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        onScroll
      );

  }, [
    ready,
    stage,
    gateOpen,
    signedIn,
    connecting,
    entryRequested
  ]);


  /* =======================================
     Enter only when Thirdweb confirms
     an active personal wallet.
     ======================================= */

  useEffect(() => {

    if (
      signedIn &&
      (entryRequested || gateOpen)
    ) {

      setEntryRequested(false);
      enterExperience();

    }

  }, [
    signedIn,
    entryRequested,
    gateOpen
  ]);


  /* Keep the landing page stationary
     while the threshold is open. */

  useEffect(() => {

    if (!gateOpen || connecting) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    gateButton.current?.focus({
      preventScroll: true
    });

    function onKey(event) {

      if (
        event.key === "Escape" &&
        !pending.current
      ) {
        closeGate();
      }

    }

    window.addEventListener(
      "keydown",
      onKey
    );

    return () => {

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        onKey
      );

    };

  }, [gateOpen, connecting]);


  useEffect(() => {

    if (stage !== "arrival") {
      window.scrollTo(0, 0);
    }

  }, [stage]);


  function discover() {

    if (!marker.current) return;

    marker.current.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
      block: "start"
    });

  }


  function enterExperience() {

    setGateOpen(false);
    setError("");

    setStage(
      selected ? "post" : "interest"
    );

    window.scrollTo(0, 0);

  }


  function closeGate() {

    if (pending.current) return;

    setGateOpen(false);
    setError("");
    setEntryRequested(false);

    armed.current = true;

    window.scrollTo(0, 0);

    discoverButton.current?.focus({
      preventScroll: true
    });

  }


  function choose(index) {

    setChoice(index);
    setArticle(0);
    setStage("post");

    try {

      sessionStorage.setItem(
        STORAGE_KEY,
        String(index)
      );

    } catch {}

  }


  async function signIn() {

    if (signedIn) {
      enterExperience();
      return;
    }

    if (!client) {

      setError(
        "Sign-in is temporarily unavailable."
      );

      setGateOpen(true);

      return;
    }

    if (busy || pending.current) return;

    pending.current = true;

    setError("");
    setConnecting(true);
    setEntryRequested(true);

    try {

      await connect({

        client,
        wallets,
        appMetadata,

        showAllWallets: false,
        setActive: true,

        title: "Enter the Holy City",

        titleIcon:
          "/assets/seito-mon.png",

        size: "compact",
        theme: "dark"

      });

    } catch {

      setEntryRequested(false);

      setError(
        "Sign-in was cancelled or could not be completed. Please try again."
      );

      setGateOpen(true);

    } finally {

      setConnecting(false);
      pending.current = false;

    }

  }


  function signOut() {

    if (wallet) disconnect(wallet);

    setChoice(null);
    setArticle(0);
    setStage("arrival");
    setGateOpen(false);
    setEntryRequested(false);
    setError("");

    armed.current = true;

    try {

      sessionStorage.removeItem(
        STORAGE_KEY
      );

    } catch {}

    window.scrollTo(0, 0);

  }


  function returnToEntrance() {

    setStage("arrival");
    setGateOpen(false);
    setError("");

    armed.current = true;

    window.scrollTo(0, 0);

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

          {/* ORIGINAL RAVENEL ARRIVAL */}

          <div className="arrival">

            <header className="original-header">

              <a href="/app/budokai2.html">

                <div className="brand-jp">
                  聖都合気武道会
                </div>

                <div className="brand-en">
                  HOLY CITY BUDŌKAI
                </div>

              </a>

              <div className="header-actions">

                <button
                  onClick={() =>
                    setLanguage(
                      language === "en"
                        ? "ja"
                        : "en"
                    )
                  }
                >
                  {language === "en"
                    ? "日本語"
                    : "EN"}
                </button>

                <button
                  onClick={discover}
                  disabled={!ready}
                >
                  {t("ACCOUNT", "会員")}
                </button>

              </div>

            </header>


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
                  onClick={discover}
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


          {/* SCROLL THRESHOLD */}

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


        /* AUTHENTICATED DISCOVERY */

        <>

          <header className="original-header">

            <a
              href="/app/budokai2.html"
              onClick={event => {
                event.preventDefault();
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

            <button
              className="quiet"
              onClick={signOut}
            >
              Sign out
            </button>

          </header>

          <main className="inner">

            <section className="panel">

              {!signedIn ? (

                <>

                  <h1>Continue your discovery</h1>

                  <button
                    className="primary wide"
                    disabled={busy || connecting}
                    onClick={() => {
                      setGateOpen(true);
                      signIn();
                    }}
                  >
                    Sign in
                  </button>

                </>

              ) : stage === "interest" ? (

                <>

                  <p className="eyebrow">
                    Your discovery
                  </p>

                  <div className="jp">
                    志
                  </div>

                  <h1>
                    What brings you here?
                  </h1>

                  <div className="choices">

                    {paths.map((path, index) => (

                      <button
                        key={path.jp}
                        onClick={() =>
                          choose(index)
                        }
                      >

                        {path.label}

                        <span aria-hidden="true">
                          ›
                        </span>

                      </button>

                    ))}

                  </div>

                  <button
                    className="quiet"
                    onClick={returnToEntrance}
                  >
                    Return to the entrance
                  </button>

                </>

              ) : selected && (

                <>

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

                  <div className="steps">

                    <button
                      aria-label="Previous post"
                      disabled={article === 0}
                      onClick={() =>
                        setArticle(0)
                      }
                    >
                      ‹
                    </button>

                    <span className="fine">
                      {article + 1} / 2
                    </span>

                    <button
                      aria-label="Next post"
                      disabled={article === 1}
                      onClick={() =>
                        setArticle(1)
                      }
                    >
                      ›
                    </button>

                  </div>

                  {article === 0 ? (

                    <button
                      className="primary wide"
                      onClick={() =>
                        setArticle(1)
                      }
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
                    onClick={() =>
                      setStage("interest")
                    }
                  >
                    Discover another interest
                  </button>

                  <p className="fine">
                    Your interests do not confer
                    membership or rank.
                  </p>

                </>

              )}

            </section>

          </main>

        </>

      )}


      {/* AIKI MUSUBI REGISTRATION OVERLAY */}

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

            <p className="eyebrow">
              聖都 · HOLY CITY
            </p>


            {/* Existing shared Aiki Musubi
                field with the Charleston
                bridge torii in the foreground */}

            <div className="gate-visual">

              <div className="musubi-field">

                <aiki-musubi
                  manifestation="budokai"
                  mode="field"
                  start="25"
                  controls="false"
                />

              </div>

              <BridgeTorii/>

            </div>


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
              disabled={
                busy ||
                connecting ||
                entryRequested
              }
              onClick={signIn}
            >

              {busy || entryRequested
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
