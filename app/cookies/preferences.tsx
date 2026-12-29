"use client";
import { useState, useSyncExternalStore } from "react";
const options = [
  ["Strictly necessary", "Remember your theme and privacy choices."],
  ["Analytics", "Allow optional usage measurement if enabled."],
  ["Embedded media", "Allow optional third-party media if enabled."],
];
const key = "delesoft-consent";
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}
function snapshot() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function choices(raw: string | null) {
  try {
    const saved = JSON.parse(raw || "null");
    return [true, saved?.analytics === true, saved?.media === true];
  } catch {
    return [true, false, false];
  }
}
export function Preferences() {
  const saved = useSyncExternalStore(subscribe, snapshot, () => null);
  const [draft, set] = useState<boolean[] | null>(null);
  const allowed = draft ?? choices(saved);
  const [status, message] = useState("");
  function save(next: boolean[]) {
    set(next);
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ analytics: next[1], media: next[2] }),
      );
      window.dispatchEvent(new Event("storage"));
      set(null);
      message("Your choices are saved on this device.");
    } catch {
      message("This browser blocked saving preferences.");
    }
  }
  return (
    <div className="prefs">
      <div className="tile">
        {options.map(([name, text], i) => (
          <label key={name}>
            <span>
              <strong>{name}</strong>
              <small>{text}</small>
            </span>
            <input
              type="checkbox"
              role="switch"
              disabled={!i}
              checked={allowed[i]}
              onChange={() => {
                set(allowed.map((value, j) => (j === i ? !value : value)));
                message("Unsaved changes");
              }}
            />
          </label>
        ))}
      </div>
      <div className="actions">
        <button className="btn primary" onClick={() => save(allowed)}>
          Save choices
        </button>
        <button className="btn" onClick={() => save([true, true, true])}>
          Accept all
        </button>
        <button className="btn" onClick={() => save([true, false, false])}>
          Necessary only
        </button>
      </div>
      <p role="status">{status}</p>
    </div>
  );
}
