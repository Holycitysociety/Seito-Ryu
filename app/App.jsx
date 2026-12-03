
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createThirdwebClient } from "thirdweb";
import {
  ThirdwebProvider,
  ConnectButton,
  useActiveAccount
} from "thirdweb/react";
import { inAppWallet } from "thirdweb/wallets";

/* =====================================================
   SEITO-RYŪ
   聖都流
   FOUNDING PORTAL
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

const TAU = Math.PI * 2;

/* LOCKED — RADIAL PLASMA 20 */

const STYLE = {
  speed: 8,
  plasma: 0,
  radiation: 0.13,
  trails: 1
};

/* FOUNDING OBJECTIVES */

const FOUNDING = {
  minimumMembers: 10,
  maximumMembers: 15,
  monthlyMembership: 150,
  patronageGoal: 2500,
  formsEndpoint: "/__forms.html"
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
    meaning: "Energy entering relationship."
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
   AIKI MUSUBI ENERGY FIELD
   ORIGINAL LOCKED VISUAL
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

    const clamp = v => Math.max(0, Math.min(1, v));

    const stars = Array.from({ length: 60 }, () => ({
      a: Math.random() * TAU,
      u: Math.random(),
      v: 0.025 + Math.random() * 0.035
    }));

    const seeds = Array.from({ length: 46 }, (_, i) => ({
      a: i * 2.399963,
      p: Math.random(),
      v: 0.035 + Math.random() * 0.05,
      r: 0.7 + Math.random(),
      z: Math.random()
    }));

    const members = Array.from({ length: 240 }, (_, i) => {
      const y = 1 - 2 * (i + 0.5) / 240;

      return {
        y,
        a: i * 2.399963,
        r: Math.sqrt(1 - y * y)
      };
    });

    function dot(x, y, r, color, opacity) {
      c.beginPath();
      c.arc(x, y, Math.max(0.1, r), 0, TAU);

      c.fillStyle =
        `rgba(${color},${clamp(opacity)})`;

      c.fill();
    }

    function glow(x, y, r, color, opacity) {
      if (r < 0.1) return;

      const g = c.createRadialGradient(
        x, y, 0, x, y, r
      );

      g.addColorStop(
        0, `rgba(${color},${clamp(opacity)})`
      );

      g.addColorStop(
        0.3,
        `rgba(${color},${clamp(opacity * 0.34)})`
      );

      g.addColorStop(1, `rgba(${color},0)`);

      c.fillStyle = g;
      c.fillRect(x-r, y-r, r*2, r*2);
    }

    function line(x1, y1, x2, y2, color, width) {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.lineCap = "round";
      c.stroke();
    }

    function pearlRing(X, Y, R, u, k, harmony) {
      const r = R * (1.95 + u * 1.16);

      const fade =
        Math.sin(Math.PI * u) *
        STYLE.radiation *
        harmony;

      for (let j = 0; j < 144; j++) {
        const a = j / 144 * TAU;
        const b = (j + 1) / 144 * TAU;

        const hue =
          (a / TAU * 360 + t * 6 + k * 65) % 360;

        const rr =
          r * (1 + 0.006 * Math.sin(a * 9 + t * 0.3));

        const h = R * (
          0.12 +
          0.17 * Math.pow(
            0.5 + 0.5 * Math.sin(
              a * 7 + t * 0.4 + k
            ),
            2
          )
        );

        const x = X + rr * Math.cos(a);
        const y = Y + rr * Math.sin(a);

        const x2 = X + (rr+h) * Math.cos(a);
        const y2 = Y + (rr+h) * Math.sin(a);

        const g = c.createLinearGradient(
          x, y, x2, y2
        );

        g.addColorStop(
          0,
          `hsla(${hue},95%,90%,${fade * 0.7})`
        );

        g.addColorStop(
          0.3,
          `hsla(${hue},92%,82%,${fade * 0.3})`
        );

        g.addColorStop(
          1, `hsla(${hue},90%,80%,0)`
        );

        line(
          x, y, x2, y2, g,
          Math.max(
            1.4,
            r * TAU / 144 * 1.15
          )
        );

        c.beginPath();
        c.arc(X, Y, rr, a, b + 0.008);

        c.strokeStyle =
          `hsla(${hue},90%,92%,${fade * 0.65})`;

        c.lineWidth = 0.65;
        c.stroke();
      }
    }

    function ki(p, R, i) {
      const r = R * p.s;
      const color = i ? indigo : ice;

      c.save();
      c.globalCompositeOperation = "lighter";

      glow(p.x, p.y, r * 1.25, color, 0.25);
      glow(p.x, p.y, r * 0.72, color, 0.29);
      glow(p.x, p.y, r * 0.2, ice, 0.4);

      // No physical sphere, shell or plasma filaments.
      // The kanji itself is the living energy center.

      c.globalCompositeOperation = "source-over";
      c.textAlign = "center";
      c.textBaseline = "middle";

      c.font = `${r * 0.76}px Georgia, serif`;

      c.shadowColor = `rgb(${color})`;
      c.shadowBlur = 12;
      c.fillStyle = "#f1f8ff";

      c.fillText("気", p.x, p.y + r * 0.04);

      c.restore();
    }

    function draw() {
      if (!W || !H) return;

      const X = W / 2;
      const Y = H * 0.48;

      const R = Math.min(W * 0.185, H * 0.145);
      const angle = t * 0.58;

      const join = clamp(blend);
      const harmony = clamp(blend - 1);
      const collective = clamp(blend - 2);

      c.globalCompositeOperation = "source-over";

      const bg = c.createRadialGradient(
        X, Y, 0, X, Y, Math.max(W,H) * 0.64
      );

      bg.addColorStop(0, "#0e1b46");
      bg.addColorStop(0.56, "#050b21");
      bg.addColorStop(1, "#02040e");

      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      c.globalCompositeOperation = "lighter";

      // Inward-moving cosmic background.
      // No arrows or arrowheads.

      for (const s of stars) {
        const u =
          ((s.u - t*s.v) % 1 + 1) % 1;

        const r =
          Math.hypot(W,H) *
          0.67 *
          Math.pow(u,1.6);

        const x = X + r * Math.cos(s.a);
        const y = Y + r * Math.sin(s.a);

        line(
          x, y,
          x + (1+u*5) * Math.cos(s.a),
          y + (1+u*5) * Math.sin(s.a),
          `rgba(${ice},${Math.sin(u*Math.PI)*0.14})`,
          0.6
        );
      }

      if (harmony > 0.001) {
        for (let k = 0; k < 3; k++) {
          pearlRing(
            X,Y,R,
            (t*0.045+k/3)%1,
            k,harmony
          );
        }

        // Golden Heaven–Earth axis.

        const axis = c.createLinearGradient(
          X,42,X,H-42
        );

        axis.addColorStop(
          0, "rgba(255,205,80,0)"
        );

        axis.addColorStop(0.08, "#ffd568");
        axis.addColorStop(0.5, "#ffe7a6");
        axis.addColorStop(0.92, "#ffd568");

        axis.addColorStop(
          1, "rgba(255,205,80,0)"
        );

        c.save();
        c.fillStyle = axis;
        c.shadowColor = "#ffc84d";
        c.shadowBlur = 17;
        c.globalAlpha = 0.24 * harmony;

        c.fillRect(X-3,42,6,H-84);

        c.globalAlpha = harmony;
        c.fillRect(X-0.85,42,1.7,H-84);
        c.restore();

        for (const yy of [58,H-58]) {
          glow(
            X,yy,18,gold,0.55*harmony
          );

          dot(X,yy,2.8,gold,harmony);
        }
      }

      const tilt =
        1.13 + 0.08*Math.sin(t*0.05);

      const fieldSize =
        R * (1-collective*0.48);

      const orbit =
        fieldSize * (1.6-0.6*harmony);

      function project(a, r = orbit) {
        const z =
          r*Math.sin(a)*Math.cos(tilt);

        const s = 520/(520-z);

        return {
          x: X+r*Math.cos(a)*s,
          y: Y+r*Math.sin(a)*Math.sin(tilt)*s,
          z,
          s
        };
      }

      // Tapered outer-circumference ghost trails.

      for (let i = 0; i < 2; i++) {
        const color = i ? indigo : ice;

        for (let j = 64; j >= 1; j--) {
          const u = j/64;

          const rr =
            orbit +
            fieldSize*0.91*Math.sin(
              u*Math.PI/2
            );

          const p = project(
            angle+i*Math.PI-
            u*Math.PI*STYLE.trails,
            rr
          );

          const size = fieldSize * (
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

      if (collective > 0.002) {
        const Q = R * 2.02;

        const group = members.map(m => {
          const a = m.a+t*0.07;
          const px = m.r*Math.cos(a);
          const pz = m.r*Math.sin(a);
          const py = m.y;

          const d =
            Q*(1+(1-collective)*1.35);

          const s = 480/(480-pz*d);

          return {
            x: X+px*d*s,
            y: Y+py*d*s,
            z: pz,
            s,
            m
          };
        }).sort((a,b) => a.z-b.z);

        glow(
          X,Y,Q*1.2,
          indigo,
          0.08*collective
        );

        for (const p of group) {
          const r = R*0.047*p.s;

          const f =
            collective*
            (0.4+0.48*(p.z+1)/2);

          const color =
            p.m.y>0 ? ice : indigo;

          glow(
            p.x,p.y,r*3,
            color,f*0.6
          );

          dot(
            p.x,p.y,r,
            color,f*0.7
          );

          dot(
            p.x,p.y,r*0.32,
            ice,f
          );
        }
      }

      // Individual Ki enter mutual relationship.

      const pair = [0,1].map(i => {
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
          x: fx+(p.x-fx)*join,
          y: fy+(p.y-fy)*join,
          z: p.z*join,
          s: 1+(p.s-1)*join,
          i
        };
      });

      pair.sort((a,b) => a.z-b.z);

      pair.forEach(
        p => ki(p,fieldSize,p.i)
      );

      if (harmony > 0.001) {
        c.globalCompositeOperation = "lighter";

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

        c.globalCompositeOperation = "source-over";

        const cr = R*0.15*pulse;

        const core = c.createRadialGradient(
          X-cr*0.32,
          Y-cr*0.36,
          0,
          X,Y,cr
        );

        core.addColorStop(0,"#fffdec");
        core.addColorStop(0.25,"#fff0a4");
        core.addColorStop(0.62,"#ffc83e");
        core.addColorStop(1,"#e9a31a");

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

        c.globalCompositeOperation = "lighter";

        for (const p of seeds) {
          const u = (t*p.v+p.p)%1;

          const r = R*(
            0.13+u*(2.4+collective*0.3)
          );

          const a =
            p.a+u*0.65+t*0.02;

          const x =
            X+r*Math.cos(a);

          const y =
            Y+r*Math.sin(a)*
            (0.88+p.z*0.12);

          const f =
            Math.pow(
              Math.sin(u*Math.PI),
              0.8
            )*harmony;

          glow(
            x,y,4+p.r*2,
            gold,f*0.24
          );

          dot(
            x,y,
            p.r*(0.7+u*0.5),
            gold,f
          );
        }

        // Heaven and Earth. No Jin marker.

        c.globalCompositeOperation = "source-over";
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

      c.globalCompositeOperation = "source-over";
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

      c.setTransform(d,0,0,d,0,0);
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

      } else if (blend !== target.current) {
        blend = target.current;
        draw();
      }

      frame = requestAnimationFrame(tick);
    }

    resize();

    const observer =
      new ResizeObserver(resize);

    observer.observe(cv);

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className="energy-field"
      aria-label="Animated Aiki Musubi energy field"
    />
  );
}

/* =====================================================
   KI PATRON BRANDING
===================================================== */

function PatronTitle({ society = false }) {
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
   THIRDWEB WALLET AUTHENTICATION
===================================================== */

function WalletConnect() {
  if (!client) {
    return (
      <div className="notice">
        Wallet connectivity awaiting configuration.
      </div>
    );
  }

  return (
    <div className="connect">
      <ConnectButton
        client={client}
        wallets={wallets}
        showAllWallets={false}
        theme="dark"
      />
    </div>
  );
}

/* =====================================================
   FOUNDING PROGRAMS
===================================================== */

const PROGRAMS = [
  {
    id: "instructor-application",
    jp: "指導者",
    title: "Instructor Registry",
    subtitle: "Japanese Martial Traditions",
    description:
      "Experienced instructors of Japanese martial arts are invited to participate in the formation of the Seito Aiki Budōkai.",
    action: "Apply as an Instructor"
  },
  {
    id: "founding-membership",
    jp: "門人",
    title: "Founding Membership",
    subtitle:
      `${FOUNDING.minimumMembers}–${FOUNDING.maximumMembers} Founding Members`,
    description:
      "Join our initial cohort of practitioners dedicated to the cultivation of Japanese martial traditions. Membership is by individual application and approval.",
    price:
      `$${FOUNDING.monthlyMembership} / month`,
    action: "Apply for Membership"
  },
  {
    id: "founding-patronage",
    jp: "後援",
    title: "Ki Patron Society",
    subtitle: "Founding Patronage",
    description:
      "Participate in the establishment of the Holy City Budō Society through patronage of its training environment, equipment and educational development.",
    price:
      `$${FOUNDING.patronageGoal.toLocaleString("en-US")} Founding Objective`,
    action: "Become a Founding Patron"
  }
];

/* =====================================================
   APPLICATION INTAKE
   NETLIFY FORMS
===================================================== */

function ApplicationForm({ program }) {
  const [status,setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch(
        FOUNDING.formsEndpoint,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded"
          },
          body:
            new URLSearchParams(data).toString()
        }
      );

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("success");

    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="application-confirmation"
        role="status"
      >
        <div className="jp gold">感謝</div>

        <h3>Thank you.</h3>

        <p>
          Your submission has been sent
          for individual review.
        </p>

        <small>
          No payment or membership commitment
          has been processed.
        </small>
      </div>
    );
  }

  return (
    <form
      name={program.id}
      method="POST"
      className="application-form"
      onSubmit={submit}
    >
      <input
        type="hidden"
        name="form-name"
        value={program.id}
      />

      <div hidden>
        <label>
          Leave blank
          <input name="bot-field"/>
        </label>
      </div>

      <label>
        Full Name

        <input
          name="name"
          autoComplete="name"
          required
        />
      </label>

      <label>
        Email Address

        <input
          type="email"
          name="email"
          autoComplete="email"
          required
        />
      </label>

      <label>
        City / Location

        <input
          name="location"
          required
        />
      </label>

      {program.id==="instructor-application" && (
        <>
          <label>
            Martial Art / Tradition

            <input
              name="discipline"
              placeholder="Aikidō, Jūdō, Kendō…"
              required
            />
          </label>

          <label>
            Rank / Teaching Credentials

            <input
              name="credentials"
              required
            />
          </label>

          <label>
            Lineage / Affiliation

            <input name="affiliation"/>
          </label>

          <label>
            Teaching Experience

            <textarea
              name="experience"
              rows={4}
            />
          </label>
        </>
      )}

      {program.id==="founding-membership" && (
        <>
          <label>
            Previous Martial Arts Experience

            <textarea
              name="experience"
              rows={3}
            />
          </label>

          <label>
            Training Interests

            <textarea
              name="interests"
              rows={3}
              required
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="membership-acknowledgment"
              value="yes"
              required
            />

            <span>
              I understand that founding membership
              is ${FOUNDING.monthlyMembership} per
              month and subject to approval.
            </span>
          </label>
        </>
      )}

      {program.id==="founding-patronage" && (
        <label>
          Intended Patronage

          <select
            name="pledge"
            required
            defaultValue=""
          >
            <option value="">
              Select amount
            </option>

            <option value="25">$25</option>
            <option value="50">$50</option>
            <option value="100">$100</option>
            <option value="250">$250</option>
            <option value="500">$500</option>
            <option value="1000">$1,000</option>
            <option value="2500">$2,500</option>

            <option value="other">
              Other / Discuss
            </option>
          </select>
        </label>
      )}

      <label>
        Additional Information

        <textarea
          name="message"
          rows={4}
        />
      </label>

      <label className="checkbox-label">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
        />

        <span>
          I consent to being contacted regarding
          this application or expression of interest.
        </span>
      </label>

      <button
        type="submit"
        className="primary-button form-button"
        disabled={status==="sending"}
      >
        {status==="sending"
          ? "Submitting…"
          : program.id==="founding-patronage"
            ? "Submit Patronage Interest"
            : "Submit Application"}
      </button>

      {status==="error" && (
        <p
          className="form-error"
          role="alert"
        >
          Submission unsuccessful.
          Please try again.
        </p>
      )}
    </form>
  );
}

/* =====================================================
   FOUNDING PROGRAM CARD
===================================================== */

function ProgramCard({
  program,
  expanded,
  onToggle
}) {
  return (
    <article className="founding-card">
      <div className="jp gold">
        {program.jp}
      </div>

      {program.id==="founding-patronage" ? (
        <PatronTitle society/>
      ) : (
        <h3>{program.title}</h3>
      )}

      <div className="founding-subtitle">
        {program.subtitle}
      </div>

      <p className="founding-description">
        {program.description}
      </p>

      {program.price && (
        <div className="founding-price">
          {program.price}
        </div>
      )}

      <button
        type="button"
        className="primary-button founding-action"
        aria-expanded={expanded}
        onClick={onToggle}
      >
        {expanded ? "Close" : program.action}
      </button>

      {expanded && (
        <ApplicationForm
          key={program.id}
          program={program}
        />
      )}
    </article>
  );
}

/* =====================================================
   FOUNDING DAYS MVP PORTAL
===================================================== */

function FoundingPortal({
  only = null,
  initialOpen = null
}) {
  const [open,setOpen] = useState(initialOpen);

  const programs = only
    ? PROGRAMS.filter(p => only.includes(p.id))
    : PROGRAMS;

  return (
    <section className="founding-portal">
      <div className="founding-heading">
        <div className="jp gold">創流期</div>

        <h2>FOUNDING DAYS</h2>

        <div className="founding-jp">
          聖都合気武道会
        </div>

        <p>Holy City Budō Society</p>

        <small>
          Charleston · South Carolina
        </small>
      </div>

      <div className="founding-intro">
        <p>
          We are establishing a community dedicated
          to the study, practice and transmission
          of Japanese martial traditions.
        </p>

        <p>
          Instructors, founding members and patrons
          are invited to participate in its formation.
        </p>
      </div>

      <div className="founding-programs">
        {programs.map(program => (
          <ProgramCard
            key={program.id}
            program={program}
            expanded={open===program.id}
            onToggle={() =>
              setOpen(
                open===program.id
                  ? null
                  : program.id
              )
            }
          />
        ))}
      </div>

      <p className="fine">
        Applications and expressions of patronage
        interest are subject to review.
        No payment is collected through these forms.
      </p>
    </section>
  );
}

/* =====================================================
   HEADER
===================================================== */

function Header() {
  return (
    <header className="header">
      <a href="/" className="brand">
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
        <a href="/#">
          縁起 · ENGI
        </a>

        <a href="#account">
          WALLET
        </a>
      </nav>
    </header>
  );
}

/* =====================================================
   AIKI MUSUBI
===================================================== */

function Musubi() {
  const [stage,setStage] = useState(2);

  return (
    <section className="musubi">
      <EnergyField stage={stage}/>

      <div className="identity">
        <div className="jp gold">
          {STAGES[stage].jp}
        </div>

        <h1>{STAGES[stage].en}</h1>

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
        ].map((jp,i) => (
          <button
            key={i}
            className={stage===i ? "active" : ""}
            onClick={() => setStage(i)}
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
        <div className="jp gold">愛</div>

        <p>Divine Love</p>

        <small>
          The generative basis
        </small>
      </div>

      <WalletConnect/>

      <p className="fine">
        An interpretive model of Seito-ryū metaphysics
        and participation. Not a projection of
        financial returns.
      </p>
    </section>
  );
}

/* =====================================================
   HOMEPAGE
===================================================== */

function Home() {
  return (
    <>
      <Musubi/>

      <section className="portal-grid">
        <a
          href="#budokai"
          className="portal"
        >
          <span>聖都合気武道会</span>

          <strong>
            SEITO AIKI BUDŌKAI
          </strong>

          <small>Train · Cultivate</small>
        </a>

        <a
          href="#patrons"
          className="portal"
        >
          <span>気後援会</span>

          <PatronTitle society/>

          <small>Support · Participate</small>
        </a>

        <a
          href="#kimusubi"
          className="portal"
        >
          <span>気結び</span>

          <strong>KI MUSUBI</strong>

          <small>Connect · Generate</small>
        </a>

        <a
          href="#account"
          className="portal"
        >
          <span className="gold">
            気両
          </span>

          <strong>KIRYŌ</strong>

          <small>Economic account</small>
        </a>
      </section>

      <FoundingPortal/>
    </>
  );
}

/* =====================================================
   KI PATRON SOCIETY
===================================================== */

function Patrons() {
  return (
    <section className="patrons-page">
      <div className="identity">
        <div className="jp gold">
          気後援会
        </div>

        <PatronTitle society/>

        <p className="motto">
          Many contributions. One purpose.
          Greater fruit.
        </p>
      </div>

      <EnergyField stage={3}/>

      <div className="panel patron-overview">
        <small>
          FOUNDING PATRONAGE OBJECTIVE
        </small>

        <div className="patron-goal">
          ${FOUNDING.patronageGoal.toLocaleString("en-US")}
        </div>

        <p>
          Supporting the establishment
          of the Seito Aiki Budōkai.
        </p>

        <div className="patron-purpose">
          <div>
            <strong>畳</strong>
            <small>Training mats</small>
          </div>

          <div>
            <strong>道場</strong>
            <small>Practice space</small>
          </div>

          <div>
            <strong>教育</strong>
            <small>Education</small>
          </div>
        </div>
      </div>

      <FoundingPortal
        only={["founding-patronage"]}
        initialOpen="founding-patronage"
      />

      <a
        className="secondary-button"
        href="#account"
      >
        Ki Patron Wallet
      </a>

      <WalletConnect/>

      <p className="fine">
        Patronage supports the development
        of the tradition and its activities.
        No financial return, ownership interest
        or investment entitlement is promised.
      </p>
    </section>
  );
}

/* =====================================================
   KI PATRON WALLET
===================================================== */

function Account() {
  const account = useActiveAccount();

  return (
    <section className="account">
      <div className="identity">
        <div className="jp">
          気後援ウォレット
        </div>

        <PatronTitle/>
      </div>

      <EnergyField
        stage={account ? 1 : 0}
      />

      <WalletConnect/>

      <div className="panel">
        <small>WALLET STATUS</small>

        <h2>
          {account ? "Connected" : "Not connected"}
        </h2>

        {account && (
          <p className="address">
            {account.address}
          </p>
        )}
      </div>

      <div className="panel gold-panel">
        <div className="jp gold">
          気両
        </div>

        <h2>KIRYŌ</h2>

        <div className="balance">—</div>

        <p>Economic account</p>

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

      <div className="kiryo-denominations">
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

      {[
        [
          "気結び",
          "Ki Musubi",
          "Participation",
          "#kimusubi"
        ],
        [
          "合気産び",
          "Aiki Musubi",
          "Generativity",
          "#kimusubi"
        ],
        [
          "気後援会",
          "Ki Patron Society",
          "Patronage",
          "#patrons"
        ],
        [
          "門人会",
          "Monjinkai",
          "Membership",
          "#membership"
        ]
      ].map(([jp,en,desc,href]) => (
        <a
          className="account-row"
          href={href}
          key={en}
        >
          <span className="row-jp">
            {jp}
          </span>

          <div>
            <strong>{en}</strong>
            <small>{desc}</small>
          </div>

          <span className="pending">
            —
          </span>
        </a>
      ))}

      <p className="fine">
        Token issuance, membership entitlements,
        patronage payments and protocol participation
        are not yet enabled.
      </p>
    </section>
  );
}

/* =====================================================
   SEITO AIKI BUDŌKAI
===================================================== */

function Budokai() {
  return (
    <section className="budokai">
      <div className="identity">
        <div className="jp">
          聖都合気武道会
        </div>

        <h1>
          SEITO AIKI BUDŌKAI
        </h1>

        <p>Holy City Budō Society</p>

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
      </div>

      <div className="budokai-invitation">
        <div className="jp gold">
          武道
        </div>

        <h2>
          Japanese Martial Traditions
        </h2>

        <p>
          A common environment for the cultivation
          and transmission of Japanese martial arts.
        </p>
      </div>

      <FoundingPortal
        only={[
          "instructor-application",
          "founding-membership"
        ]}
      />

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
   MAIN APPLICATION AND ROUTING
===================================================== */

function App() {
  const [route,setRoute] = useState(
    window.location.hash.slice(1)
  );

  useEffect(() => {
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

    return () =>
      window.removeEventListener(
        "hashchange",
        update
      );
  },[]);

  const activeNav =
    route==="patrons"
      ? "account"
      : route==="membership" ||
        route==="instructors"
        ? "budokai"
        : route;

  return (
    <div className="seito-app">
      <style>{CSS}</style>

      <Header/>

      <main>
        {route==="account" ? (
          <Account/>

        ) : route==="budokai" ? (
          <Budokai/>

        ) : route==="kimusubi" ? (
          <Musubi/>

        ) : route==="patrons" ? (
          <Patrons/>

        ) : route==="membership" ? (
          <FoundingPortal
            key="membership"
            only={["founding-membership"]}
            initialOpen="founding-membership"
          />

        ) : route==="instructors" ? (
          <FoundingPortal
            key="instructors"
            only={["instructor-application"]}
            initialOpen="instructor-application"
          />

        ) : (
          <Home/>
        )}
      </main>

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

      <nav className="bottom-nav">
        {[
          ["","Home","聖"],
          ["kimusubi","Musubi","気"],
          ["budokai","Budōkai","武"],
          ["account","Wallet","両"]
        ].map(([id,label,jp]) => (
          <a
            href={id ? `#${id}` : "#"}
            key={id}
            className={
              activeNav===id
                ? "selected"
                : ""
            }
            aria-current={
              activeNav===id
                ? "page"
                : undefined
            }
          >
            <strong>{jp}</strong>
            <small>{label}</small>
          </a>
        ))}
      </nav>
    </div>
  );
}

/* =====================================================
   COMPLETE VISUAL SYSTEM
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

html, body, #root {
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
  opacity: .55;
  cursor: default;
}

.seito-app {
  min-height: 100dvh;
  padding-bottom: 90px;
  background: var(--bg);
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
  font-family: Georgia, serif;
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
  font-family: Georgia, serif;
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

h3 {
  font-weight: 400;
}

.motto {
  color: var(--gold);
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.5;
}

/* STAGE SELECTOR */

.stage-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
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

/* WALLET */

.connect {
  display: flex;
  justify-content: center;
  margin: 16px auto 28px;
}

.notice {
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  color: var(--muted);
  font-size: 13px;
}

/* PORTAL GRID */

.portal-grid {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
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
  transition:
    border-color .2s,
    background .2s;
}

.portal:hover {
  border-color: #607cae;
}

.portal > span {
  font-size: clamp(17px,4vw,24px);
  font-family: Georgia, serif;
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

/* PANELS */

.panel {
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 8px;
  padding: 22px;
  margin: 14px 0;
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

.address {
  font-size: 12px;
  overflow-wrap: anywhere;
  color: var(--muted);
}

hr {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 18px 0;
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
}

.row-jp {
  color: var(--gold);
  min-width: 74px;
  font-size: 17px;
}

.pending {
  margin-left: auto;
  color: var(--muted);
}

.fine {
  color: var(--muted);
  font-size: 11px;
  text-align: center;
  line-height: 1.6;
  margin: 22px 0;
}

/* KIRYŌ DENOMINATIONS */

.kiryo-denominations {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 8px;
  margin: 16px 0 28px;
}

.kiryo-denominations > div {
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--panel);
  text-align: center;
  padding: 18px 5px;
}

.kiryo-denominations strong {
  display: block;
  color: var(--gold);
  font-size: clamp(20px,5vw,27px);
  font-family: Georgia, serif;
  font-weight: 400;
}

.kiryo-denominations small {
  font-size: 9px;
  letter-spacing: .12em;
}

.kiryo-denominations p {
  font-size: 12px;
  margin-bottom: 0;
}

/* BUDŌKAI */

.feature-image {
  width: 100%;
  border-radius: 7px;
  margin: 20px 0;
}

.budokai-invitation {
  padding: 28px 14px;
  text-align: center;
  border-top: 1px solid var(--line);
}

.budokai-invitation p {
  color: var(--muted);
  line-height: 1.8;
  max-width: 460px;
  margin: 14px auto;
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
  transition:
    background .2s,
    border-color .2s;
}

.primary-button {
  background: #142956;
  border: 1px solid #547bbf;
}

.primary-button:hover {
  background: #1b366b;
  border-color: #8ba8d7;
}

.secondary-button {
  background: transparent;
  border: 1px solid var(--line);
}

.secondary-button:hover {
  background: var(--panel);
}

/* FOUNDING DAYS */

.founding-portal {
  max-width: 680px;
  margin: 36px auto 20px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.founding-heading {
  text-align: center;
  padding: 22px 12px 26px;
}

.founding-heading > .jp {
  font-size: 36px;
  letter-spacing: .12em;
}

.founding-heading h2 {
  font-size: 21px;
  letter-spacing: .2em;
  margin: 16px 0 30px;
}

.founding-jp {
  font-family: Georgia, serif;
  font-size: 25px;
  letter-spacing: .05em;
}

.founding-heading p {
  font-size: 16px;
  margin: 14px 0 8px;
}

.founding-heading small {
  font-size: 11px;
  letter-spacing: .05em;
}

.founding-intro {
  max-width: 540px;
  margin: 0 auto 30px;
  text-align: center;
  padding: 0 12px;
  color: #b1c1dd;
  font-size: 14px;
  line-height: 1.8;
}

.founding-programs {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.founding-card {
  padding: 32px 22px;
  text-align: center;
  border-radius: 8px;
  border: 1px solid #34466b;
  background: radial-gradient(
    ellipse at top,
    #13234a,
    #090f23 65%,
    #050918
  );
}

.founding-card > .jp {
  font-size: 36px;
  letter-spacing: .08em;
}

.founding-card h3 {
  font-size: 22px;
  letter-spacing: .045em;
  font-weight: 400;
  margin: 17px 0 10px;
}

.founding-card .patron-title {
  margin: 18px auto 15px;
}

.founding-subtitle {
  color: #a6bbdb;
  font-size: 10px;
  letter-spacing: .13em;
  text-transform: uppercase;
  margin-top: 12px;
}

.founding-description {
  color: #bac8e1;
  font-size: 14px;
  line-height: 1.8;
  max-width: 490px;
  margin: 20px auto;
}

.founding-price {
  font-family: Georgia, serif;
  color: var(--gold);
  font-size: 23px;
  margin: 22px 0;
}

.founding-action {
  width: 100%;
  margin-bottom: 0;
  font-size: 13px;
  letter-spacing: .04em;
}

/* APPLICATION FORMS */

.application-form {
  text-align: left;
  border-top: 1px solid #34466b;
  padding-top: 12px;
  margin-top: 28px;
}

.application-form label {
  display: block;
  color: #c6d5ec;
  font-size: 13px;
  line-height: 1.5;
  margin: 19px 0;
}

.application-form input:not([type=checkbox]),
.application-form textarea,
.application-form select {
  display: block;
  width: 100%;
  background: #050918;
  border: 1px solid #34466b;
  border-radius: 5px;
  padding: 13px;
  margin-top: 9px;
  font: inherit;
  font-size: 16px;
  color: var(--ink);
  min-height: 45px;
}

.application-form textarea {
  resize: vertical;
}

.application-form select {
  appearance: auto;
}

.application-form input::placeholder,
.application-form textarea::placeholder {
  color: #687e9f;
}

.application-form .checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  line-height: 1.7;
  margin: 22px 0;
}

.checkbox-label input {
  accent-color: #c9a75c;
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  margin-top: 3px;
}

.form-button {
  width: 100%;
  margin-top: 24px;
}

.application-confirmation {
  padding: 28px 8px 8px;
  margin-top: 24px;
  border-top: 1px solid #34466b;
}

.application-confirmation h3 {
  color: var(--ink);
}

.application-confirmation p {
  color: #bac8e1;
  font-size: 14px;
  line-height: 1.7;
}

.application-confirmation small {
  display: block;
  font-size: 11px;
  line-height: 1.7;
}

.form-error {
  color: #ffaaaa;
  font-size: 12px;
  text-align: center;
  line-height: 1.6;
}

/* PATRON SOCIETY */

.patron-overview {
  text-align: center;
  border-color: #7c663a;
  padding: 30px 18px;
  background: radial-gradient(
    ellipse at top,
    #1c2030,
    #090f23 70%
  );
}

.patron-overview > small {
  font-size: 10px;
  letter-spacing: .14em;
  color: var(--gold);
}

.patron-goal {
  font-size: clamp(45px,12vw,68px);
  font-family: Georgia, serif;
  color: var(--gold);
  margin: 24px 0;
}

.patron-overview p {
  color: #c5d1e7;
  font-size: 14px;
  line-height: 1.7;
}

.patron-purpose {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  border-top: 1px solid var(--line);
  padding-top: 24px;
  margin-top: 25px;
  gap: 8px;
}

.patron-purpose strong {
  font-size: 25px;
  display: block;
  font-weight: 400;
  color: var(--gold);
  margin-bottom: 10px;
}

.patron-purpose small {
  font-size: 10px;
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

/* ACCESSIBILITY */

button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid #a5caff;
  outline-offset: 3px;
}

/* RESPONSIVE LAYOUT */

@media (min-width: 800px) {
  .portal-grid {
    grid-template-columns: repeat(4,1fr);
  }

  .founding-card {
    padding: 40px 36px;
  }

  .founding-action {
    max-width: 420px;
    margin-left: auto;
    margin-right: auto;
  }
}

@media (max-width: 380px) {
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

  .founding-card {
    padding: 28px 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`;

/* =====================================================
   MOUNT APPLICATION
===================================================== */

createRoot(
  document.getElementById("root")
).render(
  <ThirdwebProvider>
    <App/>
  </ThirdwebProvider>
);
