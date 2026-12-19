
import React, { useEffect, useRef, useState } from "react";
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

import { STAGES } from "../shared/aiki-musubi.js";


/* =====================================================
   SEITO-RYŪ — 聖都流
   SHARED VISUALIZATION v1.0

   The visualization is maintained independently.
   React owns application and authentication.
   ===================================================== */

const DEFAULT_MANIFESTATION = "cycle";

function Musubi({ manifestation = DEFAULT_MANIFESTATION }) {
  return <aiki-musubi manifestation={manifestation}/>;
}

function CollectiveField() {
  return <aiki-musubi manifestation="patrons" mode="field" start="25"/>;
}


/* =====================================================
   THIRDWEB CONFIGURATION
   ===================================================== */

const CLIENT_ID = import.meta.env.VITE_THIRDWEB_CLIENT_ID;

const client = CLIENT_ID
  ? createThirdwebClient({ clientId: CLIENT_ID })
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
  description: "Ki Musubi · Ki Kōen Wallet",
  url: window.location.origin,
  logoUrl: window.location.origin + "/assets/seito-mon.png"
};


/* =====================================================
   PUBLIC OFFERINGS
   ===================================================== */

const OFFERINGS = [
  {
    id: "budokai",
    jp: "武道会",
    en: "Holy City Budō Society",
    desc: "Training · Instructors · Founding membership"
  },
  {
    id: "patrons",
    jp: "気後援会",
    en: "Ki Kōenkai",
    desc: "Ki Patron Society · Support a living tradition"
  },
  {
    id: "kimusubi",
    jp: "気結び",
    en: "Ki Musubi",
    desc: "Relationships · Projects · Participation"
  },
  {
    id: "library",
    jp: "伝書",
    en: "Library",
    desc: "Educational content · Illustrated technical folios"
  },
  {
    id: "account",
    jp: "気両",
    en: "Ki Kōen Wallet",
    desc: "KIRYŌ · Contributions · Entitlements"
  }
];


/* =====================================================
   APPLICATION ICONS
   ===================================================== */

function LockIcon() {
  return (
    <svg width="15" height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true">

      <rect x="5" y="10" width="14" height="11" rx="2"/>
      <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
      <path d="M12 14v3"/>

    </svg>
  );
}

function Chevron() {
  return (
    <svg width="9" height="16"
      viewBox="0 0 9 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true">

      <path d="M1 1l6 7-6 7"/>

    </svg>
  );
}


/* =====================================================
   KI KŌEN WORDMARK
   ===================================================== */

function PatronTitle({ society = false }) {
  return (
    <div className="patron-title">

      <span>KI</span>

      <span className="patron-word">

        {society ? "KŌENKAI" : "KŌEN"}

        <small className="koen-gloss">
          {society ? "PATRON SOCIETY" : "PATRONAGE"}
        </small>

      </span>

      {!society && <span>WALLET</span>}

    </div>
  );
}


/* =====================================================
   HEADER
   ===================================================== */

function Header({ authenticated, onSignIn, busy }) {
  return (
    <header className="header">

      <a href="#" className="brand">

        <img src="/assets/seito-mon.png" alt="Seito-ryū crest"/>

        <div>
          <div className="brand-jp">聖都流</div>
          <div className="brand-en">SEITO-RYŪ</div>
        </div>

      </a>

      <nav className="header-nav">

        <a href="/Seito.html" className="engi-link">
          縁起 · ENGI
        </a>

        {authenticated ? (

          <a href="#account" className="header-signin">
            WALLET
          </a>

        ) : (

          <button
            className="header-signin"
            onClick={onSignIn}
            disabled={busy}>

            SIGN IN

          </button>

        )}

      </nav>

    </header>
  );
}


/* =====================================================
   OFFERINGS MENU
   ===================================================== */

function OfferingsMenu({ authenticated, onEnter, busy }) {
  return (
    <section className="offerings">

      {OFFERINGS.map(item => (

        <button
          className="offering-row"
          key={item.id}
          disabled={busy}
          onClick={() => onEnter(item.id)}>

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
   PUBLIC HOME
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

      <Musubi manifestation={DEFAULT_MANIFESTATION}/>

      <OfferingsMenu
        authenticated={false}
        onEnter={onEnter}
        busy={busy}
      />

      <div className="join-area">

        <button
          className="join-button"
          onClick={onSignIn}
          disabled={busy}>

          {busy ? "CONNECTING…" : "JOIN · SIGN IN"}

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
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {!client && (
          <p className="auth-error" role="alert">
            Sign-in requires Thirdweb configuration.
          </p>
        )}

      </div>

    </>
  );
}


/* =====================================================
   CONNECTED WALLET CONTROL
   ===================================================== */

function ConnectedControl() {
  return (
    <section className="connected-bar">

      <a className="account-indicator" href="#account">

        <span className="status-dot"/>

        <span>KI KŌEN WALLET</span>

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

function Dashboard({ account, onEnter }) {
  return (
    <>

      <Musubi manifestation={DEFAULT_MANIFESTATION}/>

      <a className="wallet-summary" href="#account">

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

            <h2 className="gold">気両 · KIRYŌ</h2>

          </div>

          <div className="balance">—</div>

        </div>

        <small>Open Ki Kōen Wallet</small>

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
   ACCOUNT NAVIGATION ROW
   ===================================================== */

function AccountRow({ jp, en, desc, href }) {
  return (
    <a className="account-row" href={href}>

      <span className="row-jp">{jp}</span>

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
   KI KŌEN WALLET
   ===================================================== */

function Account({ account }) {

  const [copyStatus, setCopyStatus] = useState("");

  async function copyAddress() {

    try {

      await navigator.clipboard.writeText(account.address);

      setCopyStatus("Address copied.");

    } catch {

      setCopyStatus("Unable to copy automatically.");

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
          jp="気後援"
          en="Ki Kōen · Patronage"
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
          KI KŌENSHA IDENTITY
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
          onClick={copyAddress}>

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
   HOLY CITY AIKI BUDŌKAI
   ===================================================== */

function Budokai() {
  return (
    <>

      <Musubi manifestation="budokai"/>

      <section className="identity budokai">

        <div className="jp gold">
          聖都合気武道会
        </div>

        <h1>SEITO AIKI BUDŌKAI</h1>

        <p>Holy City Budō Society</p>

        <img
          className="feature-image"
          src="/assets/Charleston-hero.jpg"
          alt="Charleston"
        />

        <p>Charleston · South Carolina</p>

        <a className="primary-button" href="#membership">
          Founding Membership
        </a>

        <a className="secondary-button" href="#instructors">
          Instructor Registry
        </a>

        <a className="secondary-button" href="#patrons">
          Ki Kōenkai · Patron Society
        </a>

        <a className="secondary-button" href="/Budokai.html">
          About the Budōkai
        </a>

      </section>

    </>
  );
}


/* =====================================================
   KI KŌENKAI — PATRON SOCIETY
   ===================================================== */

function Patrons() {
  return (
    <section className="patrons">

      <div className="identity">

        <div className="jp gold">気後援会</div>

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

        <h2>Participate in the Founding Days</h2>

        <p>
          Support the establishment and development
          of the Seito Aiki Budōkai and its educational
          activities.
        </p>

        <div className="patron-goal">$2,500</div>

        <small>Initial founding objective</small>

        <button
          className="primary-button full-width"
          disabled>

          Patronage checkout not yet enabled

        </button>

      </div>

      <a className="secondary-button" href="#account">
        Ki Kōen Wallet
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

      <div className="jp gold">門人会</div>

      <h1>MONJINKAI</h1>

      <p className="motto">Founding Membership</p>

      <div className="panel">

        <small className="section-label">
          FOUNDING COHORT
        </small>

        <h2>10–15 members</h2>

        <div className="membership-price">
          $150<small> / month</small>
        </div>

        <p>
          Admission is by individual application
          and approval.
        </p>

        <button
          className="primary-button full-width"
          disabled>

          Enrollment not yet enabled

        </button>

      </div>

      <p className="fine">
        Account creation does not confer membership,
        rank or teaching authority.
      </p>

      <a className="secondary-button" href="#budokai">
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

      <div className="jp gold">指導者</div>

      <h1>INSTRUCTOR REGISTRY</h1>

      <div className="panel">

        <h2>Japanese Martial Traditions</h2>

        <p>
          Qualified instructors are invited to
          express interest in participating in the
          formation of the Seito Aiki Budōkai.
        </p>

        <p>
          Credentials, lineage and affiliation
          are individually reviewed.
        </p>

        <button
          className="primary-button full-width"
          disabled>

          Applications not yet enabled

        </button>

      </div>

      <a className="secondary-button" href="#budokai">
        Return to Budōkai
      </a>

    </section>
  );
}


/* =====================================================
   EDUCATIONAL LIBRARY
   ===================================================== */

function Library() {

  const sections = [

    {
      jp: "形",
      en: "Kata Folios",
      desc: "Illustrated technical studies and instructional materials."
    },

    {
      jp: "合気",
      en: "Aiki Studies",
      desc: "The study, cultivation and experimental practice of aiki."
    },

    {
      jp: "縁起",
      en: "Seito-ryū Engi",
      desc: "Founding narratives, traditions and transmission documents."
    }

  ];

  return (
    <section className="identity">

      <div className="jp gold">伝書</div>

      <h1>LIBRARY</h1>

      {sections.map(item => (

        <div className="panel library-panel" key={item.en}>

          <div className="jp gold">{item.jp}</div>

          <h2>{item.en}</h2>

          <p>{item.desc}</p>

          <small>Content access not yet enabled.</small>

        </div>

      ))}

      <a className="secondary-button" href="#account">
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

      <div className="jp gold">記録</div>

      <h1>ACCOUNT HISTORY</h1>

      <div className="panel">

        <p>
          Payment receipts, institutional relationships
          and entitlements will appear here.
        </p>

        <small>
          Transaction history services are not yet enabled.
        </small>

      </div>

      <a className="secondary-button" href="#account">
        Return to Wallet
      </a>

    </section>
  );
}


/* =====================================================
   KI MUSUBI — RELATIONSHIPS
   ===================================================== */

function KiMusubi() {
  return (
    <>

      <Musubi manifestation="seito"/>

      <div className="panel participation-panel">

        <div className="jp gold">気結び</div>

        <h2>Participation</h2>

        <p>
          Relationships, projects and contributions
          throughout the Seito-ryū community.
        </p>

        <a className="secondary-button" href="#budokai">
          Holy City Budō Society
        </a>

        <a className="secondary-button" href="#patrons">
          Ki Kōenkai · Patron Society
        </a>

      </div>

    </>
  );
}


/* =====================================================
   APPLICATION ROUTING
   ===================================================== */

const VALID_ROUTES = new Set([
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

  const route = window.location.hash.slice(1);

  return VALID_ROUTES.has(route)
    ? route
    : "";

}

function ProtectedApplication({ route, account, onEnter }) {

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
        <Dashboard account={account} onEnter={onEnter}/>
      );

  }

}


/* =====================================================
   AUTHENTICATED BOTTOM NAVIGATION
   ===================================================== */

function BottomNavigation({ route }) {

  const activeRoute =

    ["patrons", "library", "history"].includes(route)

      ? "account"

      : ["membership", "instructors"].includes(route)

        ? "budokai"

        : route;

  const links = [
    ["", "Home", "聖"],
    ["kimusubi", "Musubi", "気"],
    ["budokai", "Budōkai", "武"],
    ["account", "Wallet", "両"]
  ];

  return (
    <nav className="bottom-nav" aria-label="Application navigation">

      {links.map(([id, label, jp]) => (

        <a
          href={id ? `#${id}` : "#"}
          key={id}
          className={activeRoute === id ? "selected" : ""}
          aria-current={activeRoute === id ? "page" : undefined}>

          <strong>{jp}</strong>

          <small>{label}</small>

        </a>

      ))}

    </nav>
  );
}


/* =====================================================
   COLOPHON
   ===================================================== */

function Footer() {
  return (
    <footer>

      <div className="jp">合気産びの武</div>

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
   APPLICATION AND AUTHENTICATION
   ===================================================== */

function App() {

  const account = useActiveAccount();

  const activeWallet = useActiveWallet();

  const reconnecting = useIsAutoConnecting();

  const { connect, isConnecting } = useConnectModal();

  const authenticated = Boolean(
    client &&
    account &&
    activeWallet?.id === wallets[0].id
  );

  const [route, setRoute] = useState(getRoute);

  const [error, setError] = useState("");

  const busy = isConnecting || reconnecting;

  const signInPending = useRef(false);


  useEffect(() => {

    document.title = "Seito-ryū | Ki Musubi";

    function update() {
      setRoute(getRoute());
    }

    window.addEventListener("hashchange", update);

    return () =>
      window.removeEventListener("hashchange", update);

  }, []);


  useEffect(() => {

    if (authenticated) {

      setError("");

      window.scrollTo(0, 0);

    }

  }, [authenticated, route]);


  function navigate(destination = "") {

    const next = VALID_ROUTES.has(destination)
      ? destination
      : "";

    setRoute(next);

    window.location.hash = next
      ? `#${next}`
      : "#";

  }


  async function enter(destination = route) {

    setError("");

    if (authenticated) {

      navigate(destination);

      return;

    }

    if (!client) {

      setError(
        "Sign-in is unavailable. Thirdweb configuration is missing."
      );

      return;

    }

    if (busy || signInPending.current) return;

    signInPending.current = true;

    navigate(destination);

    try {

      await connect({

        client,
        wallets,
        appMetadata: APP_METADATA,
        showAllWallets: false,
        setActive: true,
        title: "Seito-ryū",
        titleIcon: "/assets/seito-mon.png",
        size: "compact",
        theme: "dark"

      });

    } catch {

      setError(
        "Sign-in was cancelled or could not be completed. You may try again."
      );

    } finally {

      signInPending.current = false;

    }

  }


  return (

    <div className={
      authenticated
        ? "seito-app authenticated"
        : "seito-app signed-out"
    }>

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
        onSignIn={() => enter(route)}
        busy={busy}
      />

      {authenticated && <ConnectedControl/>}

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
            onSignIn={() => enter(route)}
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
   APPLICATION VISUAL SYSTEM

   Visualization CSS is maintained separately in
   shared/aiki-musubi.css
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
  font-family: Arial, sans-serif;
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
  font-family: Georgia, serif;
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


/* MAIN AND TYPOGRAPHY */

main {
  max-width: 720px;
  margin: auto;
  padding: 12px 16px;
}

.identity {
  text-align: center;
  padding: 12px 0 24px;
}

.jp {
  font-family: Georgia, serif;
  font-size: 32px;
}

.gold {
  color: var(--gold);
}

h1 {
  font-size: clamp(18px, 5vw, 30px);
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
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.55;
}

small {
  color: var(--muted);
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
  font-family: Georgia, serif;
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


/* PUBLIC SIGN-IN */

.join-area {
  text-align: center;
  padding: 25px 0 10px;
}

.join-button {
  display: block;
  width: 100%;
  padding: 19px 12px;
  background: linear-gradient(135deg, #1b3159, #10203e);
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


/* WALLET CONNECTION */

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


/* PATRON WORDMARK */

.patron-title {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: .35em;
  font-size: clamp(14px, 4vw, 25px);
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

.patron-word .koen-gloss {
  display: block;
  text-align: center;
  letter-spacing: .06em;
  white-space: nowrap;
  font-size: .44em;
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
  background: linear-gradient(135deg, #131b30, #090f21);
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


/* KIRYŌ DENOMINATIONS */

.denominations {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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
  font-family: Georgia, serif;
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
  font-family: Georgia, serif;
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


/* INSTITUTIONAL PAGES */

.feature-image {
  width: 100%;
  border-radius: 7px;
  margin: 20px 0;
}

.membership-price {
  color: var(--gold);
  font-family: Georgia, serif;
  font-size: 48px;
  margin: 24px 0;
}

.membership-price small {
  font-size: 14px;
}

.patron-panel {
  text-align: center;
  border-color: #7c663a;
  padding: 30px 20px;
}

.patron-goal {
  font-family: Georgia, serif;
  color: var(--gold);
  font-size: 56px;
  margin: 28px 0 12px;
}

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


/* COLOPHON */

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
  font-family: Georgia, serif;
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
  grid-template-columns: repeat(4, 1fr);
  padding: 12px 8px calc(12px + env(safe-area-inset-bottom));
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


/* SMALL MOBILE */

@media (max-width: 380px) {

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

}


/* DESKTOP */

@media (min-width: 800px) {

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

@media (prefers-reduced-motion: reduce) {

  * {
    transition: none !important;
  }

}


/* COMPACT MOBILE HEADER */

@media (max-width: 767px) {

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

}

`;


/* =====================================================
   APPLICATION MOUNT
   ===================================================== */

createRoot(document.getElementById("root")).render(

  <ThirdwebProvider>

    <App/>

  </ThirdwebProvider>

);

/* END — SEITO APP */
