
import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { createRoot } from "react-dom/client";

import { createThirdwebClient } from "thirdweb";

import {
  ThirdwebProvider,
  ConnectButton,
  useActiveAccount,
  useActiveWallet,
  useIsAutoConnecting
} from "thirdweb/react";

import { inAppWallet } from "thirdweb/wallets";

/* =====================================================
   SEITO-RYŪ
   聖都流

   KI MUSUBI
   THIRDWEB AUTHENTICATION GATE
   KI PATRON WALLET
===================================================== */

const CLIENT_ID =
  import.meta.env.VITE_THIRDWEB_CLIENT_ID;

const client = CLIENT_ID
  ? createThirdwebClient({
      clientId: CLIENT_ID
    })
  : null;

const wallets = [
  inAppWallet({
    auth: {
      options: [
        "email",
        "google",
        "passkey"
      ]
    }
  })
];

const APP_METADATA = {
  name: "Seito-ryū",
  description:
    "Ki Musubi · Ki Patron Wallet",
  url: window.location.origin,
  logoUrl:
    window.location.origin +
    "/assets/seito-mon.png"
};

/* =====================================================
   LOCKED VISUAL CONFIGURATION
   RADIAL PLASMA 20
===================================================== */

const TAU = Math.PI * 2;

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1
};

const STAGES = [
  {
    jp: "気",
    en: "KI",
    meaning: "Created potential."
  },
  {
    jp: "気結び",
    en: "KI MUSUBI",
    meaning:
      "Energy entering relationship."
  },
  {
    jp: "合気産び",
    en: "AIKI MUSUBI",
    meaning:
      "Through divine love, harmony becomes generative."
  },
  {
    jp: "合気産び",
    en: "COLLECTIVE AIKI MUSUBI",
    meaning:
      "Many energies. One purpose. Greater fruit."
  }
];

/* =====================================================
   ORIGINAL AIKI MUSUBI ENERGY FIELD
===================================================== */

function EnergyField({ stage = 2 }) {
  const canvas = useRef(null);
  const target = useRef(stage);

  useEffect(() => {
    target.current = stage;
  }, [stage]);

  useEffect(() => {
    const cv = canvas.current;
    const c = cv.getContext("2d");

    if (!c) return;

    let W = 340;
    let H = 440;
    let t = 0;
    let last = 0;
    let frame;
    let blend = target.current;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ice = "203,239,255";
    const indigo = "89,129,255";
    const gold = "255,214,100";

    const clamp = v =>
      Math.max(0, Math.min(1, v));

    const stars = Array.from(
      { length: 60 },
      () => ({
        a: Math.random() * TAU,
        u: Math.random(),
        v: 0.025 + Math.random() * 0.035
      })
    );

    const seeds = Array.from(
      { length: 46 },
      (_, i) => ({
        a: i * 2.399963,
        p: Math.random(),
        v: 0.035 + Math.random() * 0.05,
        r: 0.7 + Math.random(),
        z: Math.random()
      })
    );

    const members = Array.from(
      { length: 240 },
      (_, i) => {
        const y =
          1 - 2 * (i + 0.5) / 240;

        return {
          y,
          a: i * 2.399963,
          r: Math.sqrt(1 - y * y)
        };
      }
    );

    function dot(x,y,r,color,opacity) {
      c.beginPath();

      c.arc(
        x,y,
        Math.max(0.1,r),
        0,TAU
      );

      c.fillStyle =
        `rgba(${color},${clamp(opacity)})`;

      c.fill();
    }

    function glow(x,y,r,color,opacity) {
      if (r < 0.1) return;

      const g = c.createRadialGradient(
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

      c.fillStyle = g;

      c.fillRect(
        x-r,y-r,r*2,r*2
      );
    }

    function line(
      x1,y1,x2,y2,color,width
    ) {
      c.beginPath();
      c.moveTo(x1,y1);
      c.lineTo(x2,y2);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.lineCap = "round";
      c.stroke();
    }

    function pearlRing(
      X,Y,R,u,k,harmony
    ) {
      const r =
        R * (1.95 + u * 1.16);

      const fade =
        Math.sin(Math.PI*u) *
        STYLE.radiation *
        harmony;

      for (let j=0;j<144;j++) {
        const a = j/144*TAU;
        const b = (j+1)/144*TAU;

        const hue =
          (a/TAU*360+t*6+k*65)%360;

        const rr =
          r * (
            1 +
            0.006*Math.sin(a*9+t*0.3)
          );

        const h = R * (
          0.12 +
          0.17*Math.pow(
            0.5 +
            0.5*Math.sin(
              a*7+t*0.4+k
            ),
            2
          )
        );

        const x =
          X+rr*Math.cos(a);

        const y =
          Y+rr*Math.sin(a);

        const x2 =
          X+(rr+h)*Math.cos(a);

        const y2 =
          Y+(rr+h)*Math.sin(a);

        const g =
          c.createLinearGradient(
            x,y,x2,y2
          );

        g.addColorStop(
          0,
          `hsla(${hue},95%,90%,${fade*0.7})`
        );

        g.addColorStop(
          0.3,
          `hsla(${hue},92%,82%,${fade*0.3})`
        );

        g.addColorStop(
          1,
          `hsla(${hue},90%,80%,0)`
        );

        line(
          x,y,x2,y2,g,
          Math.max(
            1.4,
            r*TAU/144*1.15
          )
        );

        c.beginPath();

        c.arc(
          X,Y,rr,a,b+0.008
        );

        c.strokeStyle =
          `hsla(${hue},90%,92%,${fade*0.65})`;

        c.lineWidth = 0.65;
        c.stroke();
      }
    }

    function ki(p,R,i) {
      const r = R*p.s;
      const color = i ? indigo : ice;

      c.save();

      c.globalCompositeOperation =
        "lighter";

      glow(
        p.x,p.y,r*1.25,color,0.25
      );

      glow(
        p.x,p.y,r*0.72,color,0.29
      );

      glow(
        p.x,p.y,r*0.2,ice,0.4
      );

      // The kanji is the energy center.
      // No physical glass spheres.
      // No radial filaments.

      c.globalCompositeOperation =
        "source-over";

      c.textAlign = "center";
      c.textBaseline = "middle";

      c.font =
        `${r*0.76}px Georgia, serif`;

      c.shadowColor =
        `rgb(${color})`;

      c.shadowBlur = 12;
      c.fillStyle = "#f1f8ff";

      c.fillText(
        "気",
        p.x,
        p.y+r*0.04
      );

      c.restore();
    }

    function draw() {
      if (!W || !H) return;

      const X = W/2;
      const Y = H*0.48;

      const R = Math.min(
        W*0.185,
        H*0.145
      );

      const angle = t*0.58;

      const join = clamp(blend);

      const harmony =
        clamp(blend-1);

      const collective =
        clamp(blend-2);

      c.globalCompositeOperation =
        "source-over";

      const bg =
        c.createRadialGradient(
          X,Y,0,
          X,Y,
          Math.max(W,H)*0.64
        );

      bg.addColorStop(0,"#0e1b46");
      bg.addColorStop(0.56,"#050b21");
      bg.addColorStop(1,"#02040e");

      c.fillStyle = bg;
      c.fillRect(0,0,W,H);

      c.globalCompositeOperation =
        "lighter";

      // Cosmic depth. No arrows.

      for (const s of stars) {
        const u =
          ((s.u-t*s.v)%1+1)%1;

        const r =
          Math.hypot(W,H) *
          0.67 *
          Math.pow(u,1.6);

        const x =
          X+r*Math.cos(s.a);

        const y =
          Y+r*Math.sin(s.a);

        line(
          x,y,
          x+(1+u*5)*Math.cos(s.a),
          y+(1+u*5)*Math.sin(s.a),
          `rgba(${ice},${Math.sin(u*Math.PI)*0.14})`,
          0.6
        );
      }

      if (harmony>0.001) {
        for (let k=0;k<3;k++) {
          pearlRing(
            X,Y,R,
            (t*0.045+k/3)%1,
            k,harmony
          );
        }

        // Golden Heaven–Earth axis.

        const axis =
          c.createLinearGradient(
            X,42,X,H-42
          );

        axis.addColorStop(
          0,"rgba(255,205,80,0)"
        );

        axis.addColorStop(
          0.08,"#ffd568"
        );

        axis.addColorStop(
          0.5,"#ffe7a6"
        );

        axis.addColorStop(
          0.92,"#ffd568"
        );

        axis.addColorStop(
          1,"rgba(255,205,80,0)"
        );

        c.save();

        c.fillStyle = axis;
        c.shadowColor = "#ffc84d";
        c.shadowBlur = 17;

        c.globalAlpha =
          0.24*harmony;

        c.fillRect(
          X-3,42,6,H-84
        );

        c.globalAlpha = harmony;

        c.fillRect(
          X-0.85,42,1.7,H-84
        );

        c.restore();

        for (const yy of [58,H-58]) {
          glow(
            X,yy,18,gold,
            0.55*harmony
          );

          dot(
            X,yy,2.8,gold,harmony
          );
        }
      }

      const tilt =
        1.13 +
        0.08*Math.sin(t*0.05);

      const fieldSize =
        R*(1-collective*0.48);

      const orbit =
        fieldSize*(1.6-0.6*harmony);

      function project(a,r=orbit) {
        const z =
          r*Math.sin(a)*Math.cos(tilt);

        const s =
          520/(520-z);

        return {
          x:X+r*Math.cos(a)*s,
          y:Y+r*Math.sin(a)*Math.sin(tilt)*s,
          z,
          s
        };
      }

      // Outer-circumference ghost trails.

      for (let i=0;i<2;i++) {
        const color =
          i ? indigo : ice;

        for (let j=64;j>=1;j--) {
          const u = j/64;

          const rr =
            orbit +
            fieldSize*0.91 *
            Math.sin(u*Math.PI/2);

          const p = project(
            angle+i*Math.PI-
            u*Math.PI*STYLE.trails,
            rr
          );

          const size =
            fieldSize*(
              0.035+
              0.67*Math.pow(1-u,1.15)
            );

          const f =
            Math.pow(1-u,0.65) *
            STYLE.trails *
            join *
            (1-collective*0.75);

          glow(
            p.x,p.y,
            size*1.3,
            color,
            f*0.09
          );

          if (j%2===0) {
            glow(
              p.x,p.y,
              size*0.65,
              ice,
              f*0.028
            );
          }
        }
      }

      // Collective formation.
      // 240 illustrative participants.

      if (collective>0.002) {
        const Q = R*2.02;

        const group =
          members.map(m => {
            const a = m.a+t*0.07;

            const px =
              m.r*Math.cos(a);

            const pz =
              m.r*Math.sin(a);

            const py = m.y;

            const d =
              Q*(1+(1-collective)*1.35);

            const s =
              480/(480-pz*d);

            return {
              x:X+px*d*s,
              y:Y+py*d*s,
              z:pz,
              s,
              m
            };
          }).sort(
            (a,b)=>a.z-b.z
          );

        glow(
          X,Y,Q*1.2,
          indigo,
          0.08*collective
        );

        for (const p of group) {
          const r =
            R*0.047*p.s;

          const f =
            collective *
            (0.4+0.48*(p.z+1)/2);

          const color =
            p.m.y>0 ? ice : indigo;

          glow(
            p.x,p.y,
            r*3,color,f*0.6
          );

          dot(
            p.x,p.y,
            r,color,f*0.7
          );

          dot(
            p.x,p.y,
            r*0.32,ice,f
          );
        }
      }

      // Individual Ki enter relationship.

      const pair =
        [0,1].map(i => {
          const p = project(
            angle+i*Math.PI
          );

          const fx =
            X+(i?1:-1)*R*1.2+
            Math.sin(t*0.2+i)*8;

          const fy =
            Y+(i?-1:1)*R*0.8+
            Math.cos(t*0.2+i)*8;

          return {
            x:fx+(p.x-fx)*join,
            y:fy+(p.y-fy)*join,
            z:p.z*join,
            s:1+(p.s-1)*join,
            i
          };
        });

      pair.sort(
        (a,b)=>a.z-b.z
      );

      pair.forEach(
        p=>ki(p,fieldSize,p.i)
      );

      if (harmony>0.001) {
        c.globalCompositeOperation =
          "lighter";

        const pulse =
          0.94+0.06*Math.sin(t*0.7);

        glow(
          X,Y,R*0.72,
          gold,
          0.34*pulse*harmony
        );

        glow(
          X,Y,R*0.36,
          "255,184,38",
          0.88*pulse*harmony
        );

        glow(
          X,Y,R*0.19,
          "255,242,170",
          0.95*harmony
        );

        // Three-dimensional golden nucleus.

        c.globalCompositeOperation =
          "source-over";

        const cr =
          R*0.15*pulse;

        const core =
          c.createRadialGradient(
            X-cr*0.32,
            Y-cr*0.36,
            0,
            X,Y,cr
          );

        core.addColorStop(
          0,"#fffdec"
        );

        core.addColorStop(
          0.25,"#fff0a4"
        );

        core.addColorStop(
          0.62,"#ffc83e"
        );

        core.addColorStop(
          1,"#e9a31a"
        );

        c.save();

        c.globalAlpha = harmony;
        c.shadowColor = "#ffd45c";
        c.shadowBlur = 17;
        c.fillStyle = core;

        c.beginPath();
        c.arc(X,Y,cr,0,TAU);
        c.fill();

        c.restore();

        // Independent golden fruit.
        // No connecting lines.

        c.globalCompositeOperation =
          "lighter";

        for (const p of seeds) {
          const u =
            (t*p.v+p.p)%1;

          const r =
            R*(
              0.13+
              u*(2.4+collective*0.3)
            );

          const a =
            p.a+u*0.65+t*0.02;

          const x =
            X+r*Math.cos(a);

          const y =
            Y+r*Math.sin(a) *
            (0.88+p.z*0.12);

          const f =
            Math.pow(
              Math.sin(u*Math.PI),
              0.8
            )*harmony;

          glow(
            x,y,
            4+p.r*2,
            gold,
            f*0.24
          );

          dot(
            x,y,
            p.r*(0.7+u*0.5),
            gold,f
          );
        }

        // Heaven and Earth.
        // No Jin marker.

        c.globalCompositeOperation =
          "source-over";

        c.textAlign = "center";
        c.textBaseline = "alphabetic";

        c.save();

        c.globalAlpha = harmony;
        c.fillStyle = "#ffe9ac";

        c.font = "23px Georgia, serif";

        c.fillText("天",X,25);
        c.fillText("地",X,H-10);

        c.font = "9px Georgia, serif";

        c.fillText("HEAVEN",X,41);
        c.fillText("EARTH",X,H-30);

        c.restore();
      }

      c.globalCompositeOperation =
        "source-over";
    }

    function resize() {
      W = cv.clientWidth;
      H = cv.clientHeight;

      if (!W || !H) return;

      const d = Math.min(
        window.devicePixelRatio||1,
        2
      );

      cv.width = W*d;
      cv.height = H*d;

      c.setTransform(
        d,0,0,d,0,0
      );

      draw();
    }

    function tick(now) {
      const dt = last
        ? Math.min(
            0.045,
            (now-last)/1000
          )
        : 0;

      last = now;

      if (!reduced) {
        t += dt*STYLE.speed;

        blend +=
          (target.current-blend) *
          Math.min(1,dt*2);

        draw();

      } else if (blend!==target.current) {
        blend = target.current;
        draw();
      }

      frame =
        requestAnimationFrame(tick);
    }

    resize();

    const observer =
      new ResizeObserver(resize);

    observer.observe(cv);

    frame =
      requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };

  },[]);

  return (
    <canvas
      ref={canvas}
      className="energy-field"
      aria-label="Animated Aiki Musubi energy field"
    />
  );
}

/* =====================================================
   KI PATRON WORDMARK
===================================================== */

function PatronTitle({ society=false }) {
  return (
    <div className="patron-title">
      <span>KI</span>

      <span className="patron-word">
        PATRON

        <small>
          <span>パ</span>
          <span>ト</span>
          <span>ロ</span>
          <span>ン</span>
        </small>
      </span>

      <span>
        {society ? "SOCIETY" : "WALLET"}
      </span>
    </div>
  );
}

/* =====================================================
   THIRDWEB CONNECTION CONTROL

   This component remains mounted during the transition
   from the public sign-on gate to the application.
===================================================== */

function WalletConnect({ authenticated=false }) {
  if (!client) {
    return (
      <div
        className="configuration-error"
        role="alert"
      >
        <strong>SIGN IN UNAVAILABLE</strong>

        <p>
          Thirdweb Client ID is not configured.
        </p>

        <code>
          VITE_THIRDWEB_CLIENT_ID
        </code>

        <small>
          Configure the deployment environment
          and rebuild the application.
        </small>
      </div>
    );
  }

  return (
    <div className={
      authenticated
        ? "connect connected-control"
        : "connect signon-control"
    }>
      <ConnectButton
        client={client}
        wallets={wallets}
        appMetadata={APP_METADATA}
        showAllWallets={false}
        autoConnect={{ timeout:15000 }}
        theme="dark"

        connectButton={{
          label:"SIGN IN",
          style:{
            width:"100%",
            minHeight:"52px",
            background:"#15294e",
            color:"#ffe3a0",
            border:"1px solid #a68d55",
            borderRadius:"6px",
            fontWeight:"500",
            letterSpacing:".16em"
          }
        }}

        connectModal={{
          title:"Seito-ryū",
          size:"compact"
        }}
      />
    </div>
  );
}

/* =====================================================
   HEADER
===================================================== */

function Header({ authenticated=false }) {
  return (
    <header className="header">
      <a
        href={authenticated ? "#" : "/"}
        className="brand"
      >
        <img
          src="/assets/seito-mon.png"
          alt="Seito-ryū crest"
        />

        <div>
          <div className="brand-jp">
            聖都流
          </div>

          <div className="brand-en">
            SEITO-RYŪ
          </div>
        </div>
      </a>

      <nav>
        <a href="/Seito.html">
          縁起 · ENGI
        </a>

        {authenticated && (
          <a href="#account">
            WALLET
          </a>
        )}
      </nav>
    </header>
  );
}

/* =====================================================
   AIKI MUSUBI EXPERIENCE
===================================================== */

function Musubi() {
  const [stage,setStage] =
    useState(2);

  return (
    <section className="musubi">
      <EnergyField stage={stage}/>

      <div className="identity">
        <div className="jp gold">
          {STAGES[stage].jp}
        </div>

        <h1>
          {STAGES[stage].en}
        </h1>

        <p className="motto">
          {STAGES[stage].meaning}
        </p>
      </div>

      <div className="stage-grid">
        {[
          "気",
          "気結び",
          "合気産び",
          "共"
        ].map((jp,i)=>(
          <button
            key={i}
            className={
              stage===i
                ? "active"
                : ""
            }
            onClick={()=>setStage(i)}
            aria-pressed={stage===i}
          >
            <strong>{jp}</strong>

            <small>
              {[
                "KI",
                "MUSUBI",
                "AIKI MUSUBI",
                "COLLECTIVE"
              ][i]}
            </small>
          </button>
        ))}
      </div>

      {stage>=2 && (
        <div className="principles">
          <div>
            <strong>光</strong>
            <small>Light</small>
          </div>

          <div>
            <strong>熱</strong>
            <small>Heat</small>
          </div>

          <div>
            <strong>力</strong>
            <small>Power</small>
          </div>
        </div>
      )}

      <div className="divine">
        <div className="jp gold">
          愛
        </div>

        <p>Divine Love</p>

        <small>
          The generative basis
        </small>
      </div>

      <p className="fine">
        An interpretive model of Seito-ryū
        metaphysics and participation.
        Not a projection of financial returns.
      </p>
    </section>
  );
}

/* =====================================================
   PUBLIC SIGN-ON GATE

   No authenticated navigation.
   No account dashboard.
   No membership or patronage interfaces.
===================================================== */

function SignOnGate() {
  return (
    <div className="signon-gate">
      <Musubi/>

      <section className="gate-description">
        <div className="jp gold">
          気結び
        </div>

        <h2>Enter Ki Musubi</h2>

        <p>
          Sign in to establish your individual
          account and Ki Patron Wallet.
        </p>

        <p>
          Your account connects you to the
          Seito-ryū community, educational
          services and patronage.
        </p>

        <a
          href="#signin-control"
          className="secondary-button"
          onClick={event=>{
            event.preventDefault();

            document
              .getElementById("signin-control")
              ?.scrollIntoView({
                behavior:"smooth",
                block:"center"
              });
          }}
        >
          Return to Sign In
        </a>
      </section>
    </div>
  );
}

/* =====================================================
   AUTHENTICATED APPLICATION DASHBOARD
===================================================== */

function Dashboard({ account }) {
  return (
    <section className="dashboard">
      <div className="identity">
        <div className="jp gold">
          気結び
        </div>

        <h1>KI MUSUBI</h1>

        <p className="motto">
          Energy entering relationship.
        </p>
      </div>

      <EnergyField stage={2}/>

      <a
        href="#account"
        className="wallet-summary"
      >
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

        <div className="summary-balance">
          <div>
            <small>ECONOMIC ACCOUNT</small>

            <div className="jp gold">
              気両
            </div>

            <strong>KIRYŌ</strong>
          </div>

          <div className="balance">
            —
          </div>
        </div>

        <small>
          Open Ki Patron Wallet
        </small>
      </a>

      <section className="portal-grid">
        <a
          href="#budokai"
          className="portal"
        >
          <span>
            聖都合気武道会
          </span>

          <strong>
            SEITO AIKI BUDŌKAI
          </strong>

          <small>
            Train · Cultivate
          </small>
        </a>

        <a
          href="#patrons"
          className="portal"
        >
          <span>
            気後援会
          </span>

          <PatronTitle society/>

          <small>
            Support · Participate
          </small>
        </a>

        <a
          href="#kimusubi"
          className="portal"
        >
          <span>
            気結び
          </span>

          <strong>
            KI MUSUBI
          </strong>

          <small>
            Connect · Generate
          </small>
        </a>

        <a
          href="#account"
          className="portal"
        >
          <span className="gold">
            気両
          </span>

          <strong>KIRYŌ</strong>

          <small>
            Economic account
          </small>
        </a>
      </section>
    </section>
  );
}

/* =====================================================
   KI PATRON WALLET
===================================================== */

function Account({ account }) {
  const [copyStatus,setCopyStatus] =
    useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(
        account.address
      );

      setCopyStatus("Address copied.");

    } catch {
      setCopyStatus(
        "Unable to copy automatically."
      );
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

      <EnergyField stage={1}/>

      <div className="panel">
        <small>
          KI PATRON IDENTITY
        </small>

        <div className="wallet-status">
          <span className="status-dot"/>
          Connected
        </div>

        <p className="address">
          {account.address}
        </p>

        <button
          className="secondary-button copy-button"
          onClick={copyAddress}
        >
          Copy wallet address
        </button>

        {copyStatus && (
          <p
            className="fine"
            role="status"
          >
            {copyStatus}
          </p>
        )}
      </div>

      <div className="panel gold-panel">
        <div className="jp gold">
          気両
        </div>

        <h2>KIRYŌ</h2>

        <div className="balance">
          —
        </div>

        <p>Economic account</p>

        <hr/>

        <div className="balance-row">
          <span>USDC balance</span>
          <span>—</span>
        </div>

        <hr/>

        <p>
          1 KIRYŌ = 10 mg fine gold
        </p>

        <small>
          Gold-denominated unit of account.
          Balance and settlement services
          not yet enabled.
        </small>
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

      <div className="account-heading">
        <small>
          PARTICIPATION
        </small>
      </div>

      <AccountRow
        jp="気結び"
        en="Ki Musubi"
        desc="Relationships and participation"
        href="#kimusubi"
      />

      <AccountRow
        jp="合気産び"
        en="Aiki Musubi"
        desc="Generativity"
        href="#kimusubi"
      />

      <AccountRow
        jp="気後援会"
        en="Ki Patron Society"
        desc="Patronage"
        href="#patrons"
      />

      <AccountRow
        jp="門人会"
        en="Monjinkai"
        desc="Membership"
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

      <p className="fine">
        Your Thirdweb wallet is connected.
        KIRYŌ issuance, economic settlement,
        membership entitlements and patronage
        payments remain inactive.
      </p>
    </section>
  );
}

function AccountRow({
  jp,
  en,
  desc,
  href
}) {
  return (
    <a
      className="account-row"
      href={href}
    >
      <span className="row-jp">
        {jp}
      </span>

      <div>
        <strong>{en}</strong>

        <small>{desc}</small>
      </div>

      <span className="pending">
        ›
      </span>
    </a>
  );
}

/* =====================================================
   SEITO AIKI BUDŌKAI
===================================================== */

function Budokai() {
  return (
    <section className="identity budokai">
      <div className="jp">
        聖都合気武道会
      </div>

      <h1>
        SEITO AIKI BUDŌKAI
      </h1>

      <p>
        Holy City Budō Society
      </p>

      <img
        className="feature-image"
        src="/assets/Charleston-hero.jpg"
        alt="Charleston"
      />

      <p>
        Charleston · South Carolina
      </p>

      <a
        className="primary-button"
        href="/Budokai.html"
      >
        Visit the Budōkai
      </a>

      <a
        className="secondary-button"
        href="#instructors"
      >
        Instructor Registry
      </a>

      <a
        className="secondary-button"
        href="#membership"
      >
        Founding Membership
      </a>

      <a
        className="secondary-button"
        href="#patrons"
      >
        Ki Patron Society
      </a>
    </section>
  );
}

/* =====================================================
   KI PATRON SOCIETY

   General founding patronage.
   No specific equipment fundraising designation.
===================================================== */

function Patrons() {
  return (
    <section className="patrons">
      <div className="identity">
        <div className="jp gold">
          後援
        </div>

        <PatronTitle society/>

        <p className="motto">
          Many energies.
          One purpose.
          Greater fruit.
        </p>
      </div>

      <EnergyField stage={3}/>

      <div className="panel patron-panel">
        <small>
          FOUNDING PATRONAGE
        </small>

        <h2>
          Participate in the Founding Days
        </h2>

        <p>
          Support the establishment and
          development of the Seito Aiki Budōkai
          and its educational activities.
        </p>

        <div className="patron-goal">
          $2,500
        </div>

        <small>
          Initial founding objective
        </small>

        <button
          className="primary-button full-width"
          disabled
        >
          Patronage checkout not yet enabled
        </button>
      </div>

      <a
        className="secondary-button"
        href="#account"
      >
        Ki Patron Wallet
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
      <div className="jp gold">
        門人会
      </div>

      <h1>MONJINKAI</h1>

      <p className="motto">
        Founding Membership
      </p>

      <div className="panel">
        <small>
          FOUNDING COHORT
        </small>

        <h2>
          10–15 members
        </h2>

        <div className="membership-price">
          $150
          <small> / month</small>
        </div>

        <p>
          Admission is by individual
          application and approval.
        </p>

        <button
          className="primary-button full-width"
          disabled
        >
          Enrollment not yet enabled
        </button>
      </div>

      <p className="fine">
        Account creation does not confer
        membership, rank or teaching authority.
      </p>

      <a
        className="secondary-button"
        href="#budokai"
      >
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
      <div className="jp gold">
        指導者
      </div>

      <h1>INSTRUCTOR REGISTRY</h1>

      <div className="panel">
        <h2>
          Japanese Martial Traditions
        </h2>

        <p>
          Qualified instructors are invited
          to express interest in participating
          in the formation of the
          Seito Aiki Budōkai.
        </p>

        <p>
          Each instructor's credentials,
          lineage and affiliation are
          individually reviewed.
        </p>

        <button
          className="primary-button full-width"
          disabled
        >
          Applications not yet enabled
        </button>
      </div>

      <a
        className="secondary-button"
        href="#budokai"
      >
        Return to Budōkai
      </a>
    </section>
  );
}

/* =====================================================
   LIBRARY AND RECORDS

   No fabricated content access or transaction records.
===================================================== */

function Library() {
  return (
    <section className="identity">
      <div className="jp gold">
        伝書
      </div>

      <h1>LIBRARY</h1>

      <div className="panel">
        <h2>
          Educational Content
        </h2>

        <p>
          Authorized educational materials
          and transmission documents.
        </p>

        <p className="fine">
          Content entitlement services
          have not yet been enabled.
        </p>
      </div>

      <a
        className="secondary-button"
        href="#account"
      >
        Return to Wallet
      </a>
    </section>
  );
}

function History() {
  return (
    <section className="identity">
      <div className="jp gold">
        記録
      </div>

      <h1>ACCOUNT HISTORY</h1>

      <div className="panel">
        <p>
          Payment receipts, institutional
          relationships and entitlements
          will appear here.
        </p>

        <p className="fine">
          Transaction history services
          have not yet been enabled.
        </p>
      </div>

      <a
        className="secondary-button"
        href="#account"
      >
        Return to Wallet
      </a>
    </section>
  );
}

/* =====================================================
   AUTHENTICATED NAVIGATION
===================================================== */

function BottomNavigation({ route }) {
  const activeRoute =
    ["patrons","library","history"].includes(route)
      ? "account"
      : ["membership","instructors"].includes(route)
        ? "budokai"
        : route;

  return (
    <nav
      className="bottom-nav"
      aria-label="Application navigation"
    >
      {[
        ["","Home","聖"],
        ["kimusubi","Musubi","気"],
        ["budokai","Budōkai","武"],
        ["account","Wallet","両"]
      ].map(([id,label,jp])=>(
        <a
          href={id ? `#${id}` : "#"}
          key={id}
          className={
            activeRoute===id
              ? "selected"
              : ""
          }
          aria-current={
            activeRoute===id
              ? "page"
              : undefined
          }
        >
          <strong>{jp}</strong>

          <small>{label}</small>
        </a>
      ))}
    </nav>
  );
}

/* =====================================================
   FOOTER
===================================================== */

function Footer() {
  return (
    <footer>
      <div className="jp">
        合気産びの武
      </div>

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
   AUTHENTICATED ROUTE CONTROLLER
===================================================== */

function AuthenticatedApplication({
  route,
  account
}) {
  switch (route) {
    case "account":
      return (
        <Account account={account}/>
      );

    case "kimusubi":
      return <Musubi/>;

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
        <Dashboard account={account}/>
      );
  }
}

/* =====================================================
   ROOT AUTHENTICATION GATE

   THIS IS THE CRITICAL IMPLEMENTATION.

   The application is rendered only after Thirdweb
   provides an active in-app wallet account.

   Direct navigation cannot bypass this UI gate.

   Thirdweb's wallet connection state, not a local
   Boolean or fabricated login flag, governs access.
===================================================== */

function App() {
  const account =
    useActiveAccount();

  const activeWallet =
    useActiveWallet();

  const isAutoConnecting =
    useIsAutoConnecting();

  const authenticated = Boolean(
    client &&
    account &&
    activeWallet?.id === wallets[0].id
  );

  const [route,setRoute] =
    useState(
      window.location.hash.slice(1)
    );

  const previouslyAuthenticated =
    useRef(false);

  useEffect(()=>{
    document.title =
      "Seito-ryū | Ki Musubi";

    function update() {
      setRoute(
        window.location.hash.slice(1)
      );

      window.scrollTo(0,0);
    }

    window.addEventListener(
      "hashchange",
      update
    );

    return ()=>{
      window.removeEventListener(
        "hashchange",
        update
      );
    };

  },[]);

  useEffect(()=>{
    if (
      authenticated &&
      !previouslyAuthenticated.current
    ) {
      window.scrollTo(0,0);
    }

    if (
      !authenticated &&
      previouslyAuthenticated.current
    ) {
      window.scrollTo(0,0);
    }

    previouslyAuthenticated.current =
      authenticated;

  },[authenticated]);

  return (
    <div
      className={
        authenticated
          ? "seito-app authenticated"
          : "seito-app signed-out"
      }
    >
      <style>{CSS}</style>

      <Header
        authenticated={authenticated}
      />

      {/* Persistent Thirdweb control */}

      <section
        id="signin-control"
        className={
          authenticated
            ? "authentication-bar connected"
            : "authentication-bar"
        }
      >
        {!authenticated && (
          <div className="signon-heading">
            <div className="signon-jp">
              気結び
            </div>

            <h1>KI MUSUBI</h1>

            <p>
              Enter the Seito-ryū application
            </p>
          </div>
        )}

        <WalletConnect
          authenticated={authenticated}
        />

        {!authenticated && client && (
          <div className="authentication-methods">
            EMAIL · GOOGLE · PASSKEY
          </div>
        )}

        {!authenticated &&
          isAutoConnecting && (
            <div
              className="reconnecting"
              role="status"
            >
              Restoring your wallet connection…
            </div>
        )}

        {authenticated && (
          <a
            href="#account"
            className="account-shortcut"
          >
            <span className="status-dot"/>

            KI PATRON WALLET
          </a>
        )}
      </section>

      <main>
        {authenticated ? (
          <AuthenticatedApplication
            route={route}
            account={account}
          />
        ) : (
          <SignOnGate/>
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
   VISUAL SYSTEM
   ORIGINAL INDIGO / GOLD IDENTITY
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
  font-family: Arial,sans-serif;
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
  opacity: .48;
}

.seito-app {
  min-height: 100dvh;
  background: var(--bg);
}

.seito-app.authenticated {
  padding-bottom: 90px;
}

.seito-app.signed-out {
  padding-bottom: 25px;
}

/* HEADER */

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 16px;
  border-bottom: 1px solid var(--line);
  max-width: 850px;
  margin: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand img {
  width: 35px;
  height: 35px;
  object-fit: contain;
}

.brand-jp {
  font-family: Georgia,serif;
  font-size: 24px;
  letter-spacing: .12em;
}

.brand-en {
  font-size: 9px;
  letter-spacing: .17em;
  color: var(--muted);
}

.header nav {
  display: flex;
  gap: 14px;
  font-size: 10px;
  letter-spacing: .06em;
  color: var(--muted);
}

/* AUTHENTICATION GATE */

.authentication-bar {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 20px 16px;
  text-align: center;
}

.signon-heading {
  padding: 10px 0 20px;
}

.signon-jp {
  font-family: Georgia,serif;
  font-size: 36px;
  color: var(--gold);
  letter-spacing: .1em;
}

.signon-heading h1 {
  font-size: 22px;
  letter-spacing: .2em;
  margin: 12px 0;
}

.signon-heading p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 0;
}

.connect {
  display: flex;
  justify-content: center;
  align-items: center;
}

.signon-control {
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
}

.signon-control > button {
  width: 100%;
}

.authentication-methods {
  color: var(--muted);
  font-size: 9px;
  letter-spacing: .15em;
  margin: 17px 0 4px;
}

.reconnecting {
  font-size: 11px;
  color: var(--gold);
  margin-top: 13px;
}

.configuration-error {
  width: 100%;
  max-width: 420px;
  margin: auto;
  border: 1px solid #966a43;
  border-radius: 6px;
  padding: 22px 15px;
  background: #1d1513;
  color: #ffe3a0;
}

.configuration-error strong {
  font-size: 12px;
  letter-spacing: .12em;
}

.configuration-error p {
  font-size: 13px;
}

.configuration-error code {
  display: block;
  overflow-wrap: anywhere;
  font-size: 11px;
  background: #100e12;
  padding: 12px 6px;
  margin: 15px 0;
}

.configuration-error small {
  display: block;
  line-height: 1.6;
}

.authentication-bar.connected {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.account-shortcut {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--gold);
  letter-spacing: .06em;
}

.gate-description {
  max-width: 480px;
  margin: 25px auto 10px;
  padding: 28px 14px;
  text-align: center;
  border-top: 1px solid var(--line);
}

.gate-description p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
}

/* MAIN */

main {
  max-width: 720px;
  margin: auto;
  padding: 12px 16px;
}

.energy-field {
  display: block;
  width: 100%;
  height: clamp(350px,110vw,540px);
}

.identity {
  text-align: center;
  padding: 12px 0 24px;
}

.jp {
  font-family: Georgia,serif;
  font-size: 32px;
}

.gold {
  color: var(--gold);
}

h1 {
  font-size: clamp(18px,5vw,30px);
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
  font-family: Georgia,serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.5;
}

/* FOUR STAGES */

.stage-grid {
  display: grid;
  grid-template-columns:
    repeat(4,minmax(0,1fr));
  gap: 6px;
}

.stage-grid button {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--muted);
  padding: 14px 2px;
}

.stage-grid button strong {
  display: block;
  font-size: 19px;
  font-weight: 400;
  color: var(--ink);
  margin-bottom: 8px;
}

.stage-grid button small {
  font-size: 8px;
}

.stage-grid button.active {
  border-color: #dab66e;
  box-shadow: 0 0 15px #ffca3820;
}

.principles {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  text-align: center;
  border-top: 1px solid var(--line);
  margin-top: 30px;
  padding-top: 24px;
}

.principles strong {
  display: block;
  font-size: 30px;
  font-weight: 400;
  margin-bottom: 10px;
}

small {
  color: var(--muted);
}

.divine {
  text-align: center;
  padding: 28px 0;
}

.divine p {
  margin: 8px 0;
}

/* DASHBOARD WALLET SUMMARY */

.wallet-summary {
  display: block;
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
  font-size: 23px;
}

.wallet-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: #b6d9c6;
  font-size: 12px;
  margin: 22px 0 12px;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #7bcba1;
  box-shadow: 0 0 8px #7bcba155;
  border-radius: 50%;
  flex-shrink: 0;
}

.summary-divider {
  height: 1px;
  background: var(--line);
  margin: 22px 0;
}

.summary-balance {
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  margin-bottom: 22px;
}

.summary-balance .jp {
  font-size: 27px;
  margin-top: 9px;
}

.summary-balance small {
  font-size: 9px;
  letter-spacing: .08em;
}

.summary-balance strong {
  font-weight: 400;
  font-size: 11px;
  letter-spacing: .15em;
}

/* APPLICATION PORTALS */

.portal-grid {
  display: grid;
  grid-template-columns:
    repeat(2,minmax(0,1fr));
  gap: 10px;
  margin: 24px 0;
}

.portal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 12px;
  padding: 22px 8px;
  min-height: 145px;
  border: 1px solid var(--line);
  background: radial-gradient(
    ellipse at top,
    #11204a,
    #060b19
  );
  border-radius: 8px;
}

.portal > span {
  font-size: clamp(17px,4vw,24px);
  font-family: Georgia,serif;
}

.portal strong {
  font-size: 10px;
  letter-spacing: .08em;
}

.portal small {
  font-size: 11px;
}

/* KI PATRON WORDMARK */

.patron-title {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: .35em;
  font-size: clamp(14px,4vw,25px);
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

.portal .patron-title {
  font-size: 9px;
  margin: 0;
}

/* ACCOUNT */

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

.account .panel:first-of-type {
  text-align: center;
}

.gold-panel {
  border-color: #7c663a;
  background: linear-gradient(
    135deg,
    #111728,
    #080d1c
  );
}

.balance {
  color: var(--gold);
  font-size: 40px;
  margin: 18px 0;
}

.balance-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
}

.address {
  font-size: 12px;
  overflow-wrap: anywhere;
  color: var(--muted);
  line-height: 1.7;
  user-select: text;
}

.copy-button {
  width: 100%;
  max-width: 300px;
  margin-left: auto !important;
  margin-right: auto !important;
  font-size: 12px !important;
}

hr {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 18px 0;
}

.denominations {
  display: grid;
  grid-template-columns:
    repeat(3,minmax(0,1fr));
  gap: 8px;
  margin: 16px 0 28px;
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
  font-family: Georgia,serif;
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

.account-heading {
  margin: 25px 0 10px;
  font-size: 10px;
  letter-spacing: .14em;
}

.account-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}

.account-row small {
  display: block;
  margin-top: 5px;
  line-height: 1.5;
}

.account-row strong {
  font-size: 14px;
  font-weight: 500;
}

.row-jp {
  color: var(--gold);
  min-width: 74px;
  font-size: 17px;
}

.pending {
  margin-left: auto;
  color: var(--muted);
  font-size: 23px;
}

/* BUDŌKAI */

.feature-image {
  width: 100%;
  border-radius: 7px;
  margin: 20px 0;
}

/* FOUNDING MEMBERSHIP */

.membership-price {
  color: var(--gold);
  font-family: Georgia,serif;
  font-size: 48px;
  margin: 24px 0;
}

.membership-price small {
  font-size: 14px;
}

/* PATRONAGE */

.patron-panel {
  text-align: center;
  border-color: #7c663a;
  padding: 30px 20px;
}

.patron-panel > small {
  font-size: 10px;
  letter-spacing: .1em;
}

.patron-goal {
  font-family: Georgia,serif;
  color: var(--gold);
  font-size: 56px;
  margin: 28px 0 12px;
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

/* FOOTNOTES */

.fine {
  color: var(--muted);
  font-size: 11px;
  text-align: center;
  line-height: 1.6;
  margin: 22px 0;
}

/* FOOTER */

footer {
  max-width: 600px;
  margin: auto;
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
  font-family: Georgia,serif;
  font-size: 15px;
  line-height: 1.5;
}

footer small {
  display: block;
  margin-top: 22px;
}

/* AUTHENTICATED BOTTOM NAVIGATION */

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: repeat(4,1fr);
  padding:
    12px 8px
    calc(12px + env(safe-area-inset-bottom));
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

button:focus-visible,
a:focus-visible {
  outline: 2px solid #a5caff;
  outline-offset: 3px;
}

@media (min-width:800px) {
  .portal-grid {
    grid-template-columns: repeat(4,1fr);
  }
}

@media (max-width:380px) {
  .header {
    padding: 16px 12px;
  }

  .header nav {
    gap: 9px;
    font-size: 9px;
  }

  .brand {
    gap: 8px;
  }

  .brand img {
    width: 30px;
    height: 30px;
  }

  main {
    padding: 12px;
  }

  .authentication-bar.connected {
    justify-content: center;
  }

  .row-jp {
    min-width: 62px;
  }
}

@media (prefers-reduced-motion:reduce) {
  * {
    transition: none !important;
  }
}
`;

/* =====================================================
   APPLICATION MOUNT
===================================================== */

createRoot(
  document.getElementById("root")
).render(
  <ThirdwebProvider>
    <App/>
  </ThirdwebProvider>
);
