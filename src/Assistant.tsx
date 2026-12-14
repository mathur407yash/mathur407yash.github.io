import React, { useState } from "react";
import { topics, answer } from "./knowledge";
export default function Assistant() {
  const [q, set] = useState(""),
    [log, chat] = useState<{ q: string; i: number }[]>([]);
  function ask(s: string) {
    if (!s.trim()) return;
    chat([...log, { q: s, i: answer(s, log.at(-1)?.i) }]);
    set("");
  }
  return (
    <>
      <h2>Ask Yash</h2>
      <p>Local portfolio search. No conversation is collected.</p>
      <div aria-live="polite">
        {log.map(({ q, i }, n) => (
          <article key={n}>
            <strong>{q}</strong>
            <p>
              {topics[i]?.[2] ??
                "I don’t have verified information on that. Try a topic below."}
            </p>
            {topics[i] && (
              <a
                href={topics[i][3]}
                onClick={() => document.querySelector("dialog")?.close()}
              >
                View source ↗
              </a>
            )}
          </article>
        ))}
      </div>
      <div className="chips">
        {topics
          .filter((_, i) => !log.some((x) => x.i === i))
          .slice(0, 4)
          .map((t) => (
            <button key={t[0]} onClick={() => ask(t[0])}>
              {t[0]}
            </button>
          ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        <label>
          Your question
          <input value={q} onChange={(e) => set(e.target.value)} required />
        </label>
        <button className="primary">Ask →</button>
      </form>
    </>
  );
}
