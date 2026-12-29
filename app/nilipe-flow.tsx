"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Pause,
  Play,
  QrCode,
  ReceiptText,
  Wallet,
} from "lucide-react";
import "./nilipe-flow.css";

const steps = [
  {
    x: 50,
    y: 13,
    icon: ReceiptText,
    label: "Request",
    title: "Create a payment request",
    actor: "Seller",
    description:
      "Enter the amount and a short description so the customer knows what they’re paying for.",
    status: "Request created",
  },
  {
    x: 84,
    y: 40,
    icon: QrCode,
    label: "Share",
    title: "Share a link or QR code",
    actor: "Seller",
    description:
      "Send the payment link in a message or show the QR code in person. Both open the same request.",
    status: "Awaiting payment",
  },
  {
    x: 71,
    y: 85,
    icon: CreditCard,
    label: "Pay",
    title: "Customer pays",
    actor: "Customer",
    description:
      "Check the amount and choose an available method, such as M-Pesa, a bank deposit or a debit or credit card. No app download is needed.",
    status: "Payment submitted",
  },
  {
    x: 29,
    y: 85,
    icon: BadgeCheck,
    label: "Confirm",
    title: "Payment confirmed",
    actor: "Nilipe",
    description:
      "Once the provider confirms the payment, the request shows as paid. The seller can match it to the original order.",
    status: "Payment confirmed",
  },
  {
    x: 16,
    y: 40,
    icon: Wallet,
    label: "Receive",
    title: "Receive funds",
    actor: "Seller",
    description:
      "The seller receives the funds through the selected payout option. Availability and timing depend on the provider.",
    status: "Funds received",
  },
];

export function NilipeFlow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);
  const step = steps[active];
  const last = active === steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === steps.length - 2) setPlaying(false);
      setActive(active + 1);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  function select(i: number) {
    setPlaying(false);
    setActive(i);
  }

  return (
    <div className="payment-flow" data-still={still}>
      <div className="payment-stage">
        <div className="payment-map" role="group" aria-label="Payment steps">
          <svg
            className="wiring"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={steps.map((s) => s.x + "," + s.y).join(" ")}
              className="route"
            />
            <polyline
              className="payment-trail"
              points={steps.map((s) => s.x + "," + s.y).join(" ")}
              pathLength="100"
            />
            {steps.map(({ x, y, label }, i) => (
              <g key={label} className={i === active ? "connected" : ""}>
                <path d={`M50 49L${x} ${y}`} />
                <circle
                  className="payment-spark"
                  cx="50"
                  cy="49"
                  r="0.72"
                  style={
                    {
                      "--dx": x - 50 + "%",
                      "--dy": y - 49 + "%",
                      animationDelay: -i * 0.57 + "s",
                    } as React.CSSProperties
                  }
                />
              </g>
            ))}
          </svg>
          <div className="payment-hub">Nilipe</div>
          {steps.map(({ x, y, label, icon: Icon }, i) => (
            <button
              key={label}
              style={{ left: x + "%", top: y + "%" }}
              onClick={() => select(i)}
              aria-pressed={active === i}
              aria-controls="payment-details"
            >
              <Icon
                style={{ animationDelay: -i * 0.8 + "s" }}
                aria-hidden="true"
              />
              <span>0{i + 1}</span>
              <strong>{label}</strong>
            </button>
          ))}
        </div>
        <button className="ambient-toggle" onClick={() => setStill(!still)}>
          {still ? <Play size={13} /> : <Pause size={13} />}{" "}
          {still ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      <div className="tile payment-panel">
        <div className="row">
          <span className="eyeline">STEP 0{active + 1} / 05</span>
          <button
            className="tour"
            onClick={() => {
              if (last) setActive(0);
              setPlaying(!playing);
            }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}{" "}
            {playing ? "Pause" : last ? "Replay" : "Play flow"}
          </button>
        </div>
        <div id="payment-details" aria-live="polite" aria-atomic="true">
          <div className="step-copy" key={active}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
          <div className="payment-example">
            <small className="eyeline">DEMO · {step.actor}</small>
            <div className="row">
              <strong>KES 2,500</strong>
              <span>{step.status}</span>
            </div>
          </div>
        </div>
        <div className="row payment-actions">
          <button disabled={!active} onClick={() => select(active - 1)}>
            <ArrowLeft size={16} />
            Previous
          </button>
          <button onClick={() => select(last ? 0 : active + 1)}>
            {last ? "Start again" : "Next step"}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
