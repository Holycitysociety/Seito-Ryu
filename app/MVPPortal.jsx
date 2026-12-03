
import React, { useState } from "react";

const PROGRAMS = [
  {
    id: "instructor-application",
    jp: "指導者",
    title: "Instructor Registry",
    subtitle: "Japanese Martial Arts",
    description:
      "We invite qualified instructors of Japanese martial traditions to express interest in participating in the Seito Aiki Budōkai.",
    action: "Instructor Application"
  },
  {
    id: "founding-membership",
    jp: "門人",
    title: "Founding Membership",
    subtitle: "10–15 Founding Members",
    description:
      "Applications are open for our initial training cohort. Membership is subject to individual review, suitability and approval.",
    price: "$150 / month",
    action: "Apply for Membership"
  },
  {
    id: "founding-patronage",
    jp: "後援",
    title: "Ki Patron Society",
    subtitle: "Founding Patronage",
    description:
      "Support the establishment of the Holy City Budō Society and the development of its training environment.",
    price: "$2,500 Founding Objective",
    action: "Become a Founding Patron"
  }
];

function ApplicationForm({ program }) {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams(data).toString()
      });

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
      <div className="mvp-confirmation" role="status">
        <div className="mvp-jp">感謝</div>

        <h3>Thank you.</h3>

        <p>
          Your submission has been received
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
      className="mvp-form"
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
          <input name="bot-field" />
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

        <input name="location" required />
      </label>

      {program.id === "instructor-application" && (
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

            <input name="credentials" required />
          </label>

          <label>
            Lineage / Affiliation

            <input name="affiliation" />
          </label>

          <label>
            Teaching Experience

            <textarea
              name="experience"
              rows="4"
            />
          </label>
        </>
      )}

      {program.id === "founding-membership" && (
        <>
          <label>
            Previous Martial Arts Experience

            <textarea
              name="experience"
              rows="3"
            />
          </label>

          <label>
            Training Interests

            <textarea
              name="interests"
              rows="3"
              required
            />
          </label>

          <label className="mvp-check">
            <input
              type="checkbox"
              name="membership-acknowledgment"
              value="yes"
              required
            />

            <span>
              I understand that founding membership
              is $150 per month and subject to approval.
            </span>
          </label>
        </>
      )}

      {program.id === "founding-patronage" && (
        <label>
          Intended Patronage

          <select name="pledge" required>
            <option value="">Select amount</option>
            <option value="25">$25</option>
            <option value="50">$50</option>
            <option value="100">$100</option>
            <option value="250">$250</option>
            <option value="500">$500</option>
            <option value="1000">$1,000</option>
            <option value="other">
              Other / Discuss
            </option>
          </select>
        </label>
      )}

      <label>
        Additional Information

        <textarea name="message" rows="4" />
      </label>

      <label className="mvp-check">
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
        disabled={status === "sending"}
        className="mvp-button"
      >
        {status === "sending"
          ? "Submitting…"
          : program.action}
      </button>

      {status === "error" && (
        <p className="mvp-error" role="alert">
          Submission unsuccessful.
          Please try again.
        </p>
      )}
    </form>
  );
}

export default function MVPPortal() {
  const [open, setOpen] = useState(null);

  return (
    <section className="mvp-portal">
      <style>{CSS}</style>

      <div className="mvp-heading">
        <div className="mvp-jp">創流期</div>

        <h2>FOUNDING DAYS</h2>

        <div className="mvp-society">
          聖都合気武道会
        </div>

        <p>Holy City Budō Society</p>

        <small>Charleston · South Carolina</small>
      </div>

      <div className="mvp-introduction">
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

      {PROGRAMS.map(program => (
        <article
          className="mvp-card"
          key={program.id}
        >
          <div className="mvp-jp">
            {program.jp}
          </div>

          <h3>{program.title}</h3>

          <div className="mvp-subtitle">
            {program.subtitle}
          </div>

          <p>{program.description}</p>

          {program.price && (
            <div className="mvp-price">
              {program.price}
            </div>
          )}

          {program.id === "founding-patronage" && (
            <div className="mvp-patron-brand">
              <span>KI</span>

              <span className="mvp-patron-word">
                PATRON

                <small>パ ト ロ ン</small>
              </span>

              <span>SOCIETY</span>
            </div>
          )}

          <button
            className="mvp-button"
            aria-expanded={open === program.id}
            onClick={() =>
              setOpen(
                open === program.id
                  ? null
                  : program.id
              )
            }
          >
            {open === program.id
              ? "Close"
              : program.action}
          </button>

          {open === program.id && (
            <ApplicationForm
              key={program.id}
              program={program}
            />
          )}
        </article>
      ))}

      <p className="mvp-fine">
        Applications and patronage expressions
        of interest are subject to review.
        No payment is collected through these forms.
      </p>
    </section>
  );
}

const CSS = `
.mvp-portal {
  max-width: 680px;
  margin: 32px auto;
  padding: 20px 0;
  border-top: 1px solid #263658;
}

.mvp-heading {
  text-align: center;
  padding: 30px 12px;
}

.mvp-jp {
  color: #ffe3a0;
  font-family: Georgia, serif;
  font-size: 34px;
  font-weight: 400;
  letter-spacing: .1em;
}

.mvp-heading h2 {
  letter-spacing: .2em;
  font-size: 20px;
  font-weight: 400;
}

.mvp-society {
  font-family: Georgia, serif;
  font-size: 23px;
  margin-top: 28px;
}

.mvp-heading p {
  margin: 10px 0;
  color: #eef5ff;
}

.mvp-introduction {
  max-width: 520px;
  text-align: center;
  margin: 0 auto 30px;
  color: #b1c1dd;
  line-height: 1.8;
  font-size: 14px;
}

.mvp-card {
  text-align: center;
  background: radial-gradient(
    ellipse at top,
    #13234a,
    #090f23 65%,
    #050918
  );
  border: 1px solid #34466b;
  border-radius: 8px;
  margin: 18px 0;
  padding: 30px 22px;
}

.mvp-card h3 {
  font-size: 21px;
  font-weight: 400;
  letter-spacing: .06em;
  margin: 15px 0 8px;
}

.mvp-subtitle {
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #a6bbdb;
}

.mvp-card p {
  font-size: 14px;
  line-height: 1.7;
  color: #bac8e1;
}

.mvp-price {
  font-family: Georgia, serif;
  font-size: 23px;
  color: #ffe3a0;
  margin: 24px 0;
}

.mvp-button {
  display: block;
  width: 100%;
  color: #f0f5ff;
  background: linear-gradient(
    135deg,
    #1d3565,
    #112349
  );
  border: 1px solid #5576ae;
  border-radius: 5px;
  padding: 15px 12px;
  margin-top: 20px;
  font-size: 13px;
  letter-spacing: .045em;
}

.mvp-button:disabled {
  opacity: .55;
}

.mvp-form {
  margin-top: 25px;
  padding-top: 24px;
  border-top: 1px solid #34466b;
  text-align: left;
}

.mvp-form label {
  display: block;
  margin: 17px 0;
  font-size: 12px;
  color: #c6d5ec;
}

.mvp-form input:not([type=checkbox]),
.mvp-form textarea,
.mvp-form select {
  display: block;
  width: 100%;
  margin-top: 9px;
  border: 1px solid #34466b;
  border-radius: 5px;
  padding: 13px;
  color: #eef5ff;
  background: #050918;
  font-family: inherit;
  font-size: 16px;
}

.mvp-form textarea {
  resize: vertical;
}

.mvp-form .mvp-check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.6;
}

.mvp-check input {
  accent-color: #c9a75c;
  flex-shrink: 0;
}

.mvp-patron-brand {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: .4em;
  font-size: 20px;
  letter-spacing: .06em;
  margin: 24px 0;
}

.mvp-patron-word {
  display: flex;
  flex-direction: column;
}

.mvp-patron-word small {
  font-size: 9px;
  margin-top: 5px;
}

.mvp-confirmation {
  margin-top: 25px;
  border-top: 1px solid #34466b;
  padding-top: 25px;
}

.mvp-error {
  color: #ffaaaa !important;
}

.mvp-fine {
  text-align: center;
  color: #91a8cf;
  font-size: 11px;
  line-height: 1.7;
}
`;
