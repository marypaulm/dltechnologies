"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Copy, Pencil } from "lucide-react";

export function Enquiry({
  email,
  topics,
}: {
  email: string;
  topics?: string[];
}) {
  const [brief, review] = useState("");
  const [feedback, announce] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const topic = query.get("topic");
    const select = form.current?.querySelector<HTMLSelectElement>(
      'select[name="topic"]',
    );
    if (select && topic && topics?.includes(topic)) select.value = topic;
    const service = query.get("service");
    if (!service) return;
    const choice = form.current?.querySelectorAll<HTMLInputElement>(
      'input[name="services"]',
    );
    choice?.forEach((input) => {
      if (input.value === service) input.checked = true;
    });
  }, [topics]);

  function prepare(data: FormData) {
    const services = data.getAll("services").join(", ");
    review(
      [
        "Hello Delesoft,",
        "",
        String(data.get("description")).trim(),
        "",
        ...(topics
          ? [
              "Enquiry: " + data.get("topic"),
              "Organisation: " + (data.get("organisation") || "—"),
            ]
          : [
              "Services: " + (services || "Help me decide"),
              "Budget: " + data.get("budget"),
              "Timeline: " + data.get("timeline"),
            ]),
        "",
        data.get("name"),
        data.get("email"),
      ].join("\n"),
    );
    announce("");
    requestAnimationFrame(() => preview.current?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      announce("Copied. Paste your brief into an email to " + email + ".");
    } catch {
      preview.current?.select();
      announce("Your brief is selected. Copy it and email " + email + ".");
    }
  }
  return (
    <div className="direct">
      <form
        ref={form}
        hidden={!!brief}
        onSubmit={(event) => {
          event.preventDefault();
          prepare(new FormData(event.currentTarget));
        }}
      >
        {topics ? (
          <>
            <label>
              Enquiry type
              <select name="topic">
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <IdentityFields />
            <label>
              Organisation (optional)
              <input
                name="organisation"
                autoComplete="organization"
                maxLength={100}
                placeholder="Company or team"
              />
            </label>
          </>
        ) : (
          <>
            <fieldset>
              <legend>What do you need?</legend>
              <div className="choices">
                {[
                  "Software engineering",
                  "Product design",
                  "Data & analytics",
                  "Training",
                ].map((name) => (
                  <label key={name}>
                    <input type="checkbox" name="services" value={name} />
                    <span>{name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="fields">
              <label>
                Budget
                <select name="budget">
                  {[
                    "Open to advice",
                    "Under €5,000",
                    "€5,000 – €15,000",
                    "€15,000 – €30,000",
                    "€30,000+",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
              <label>
                Start date
                <select name="timeline">
                  {[
                    "Flexible",
                    "This month",
                    "In 1–3 months",
                    "In 3+ months",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            </div>
          </>
        )}
        <label>
          {topics ? "Message" : "Project brief"}
          <textarea
            onChange={(event) =>
              event.currentTarget.setCustomValidity(
                event.currentTarget.value.trim()
                  ? ""
                  : "Please describe your project.",
              )
            }
            name="description"
            required
            maxLength={800}
            rows={4}
            placeholder="What would you like to build or improve?"
            data-lenis-prevent
          />
        </label>
        {!topics && <IdentityFields />}
        {topics && (
          <p>
            Handled under our
            <a
              className="text-link"
              href="/privacy"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Notice
            </a>
            .
          </p>
        )}
        <button className="btn primary" type="submit">
          Review brief <ArrowRight />
        </button>
        <p>Review your message before opening your email app.</p>
      </form>
      {brief && (
        <div className="review">
          <h3>Review your brief</h3>
          <p>Send this to {email} from your email app.</p>
          <textarea
            ref={preview}
            readOnly
            value={brief}
            aria-label="Project brief preview"
            rows={12}
            data-lenis-prevent
          />
          <div className="actions">
            <a
              className="btn primary"
              href={
                "mailto:" +
                email +
                "?subject=Project%20enquiry&body=" +
                encodeURIComponent(brief)
              }
            >
              Open email app <ArrowUpRight />
            </a>
            <button className="btn" onClick={copy}>
              <Copy />
              Copy brief
            </button>
            <button
              className="btn"
              onClick={() => {
                review("");
                requestAnimationFrame(() =>
                  form.current?.querySelector("textarea")?.focus(),
                );
              }}
            >
              <Pencil />
              Edit
            </button>
          </div>
          <p role="status">{feedback}</p>
        </div>
      )}
    </div>
  );
}

function IdentityFields() {
  return (
    <div className="fields">
      <label>
        Your name
        <input
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={160}
        />
      </label>
    </div>
  );
}
