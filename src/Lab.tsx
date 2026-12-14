import React, { useEffect, useState } from "react";
export default function Lab() {
  const [mode, set] = useState("API lifecycle"),
    [scenario, choose] = useState("Temporary failure"),
    [start, run] = useState(0),
    [elapsed, tick] = useState(0);
  const stages =
    mode === "API lifecycle"
      ? ["Client", "API gateway", "Backend", "Database", "Response"]
      : scenario === "Success"
        ? ["Attempt 1", "200 OK"]
        : scenario === "Rate limited"
          ? ["Attempt 1", "429 · Retry-After", "Wait", "Attempt 2", "200 OK"]
          : [
              "Attempt 1 · 503",
              "Backoff · 1 unit",
              "Attempt 2 · 503",
              "Backoff · 2 units",
              "Wait",
              "Attempt 3 · 200",
            ];
  const duration = mode === "Concurrency" ? 1800 : stages.length * 450;
  useEffect(() => {
    if (!start) return;
    const id = setInterval(() => {
      const t = Math.min(performance.now() - start, duration);
      tick(t);
      if (t === duration) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, [start, duration]);
  return (
    <section id="lab">
      <small>PLAYGROUND</small>
      <h2>Engineering lab</h2>
      <p>Educational simulations running in your browser.</p>
      <div className="chips">
        {["API lifecycle", "Resilience", "Concurrency"].map((x) => (
          <button
            aria-pressed={mode === x}
            onClick={() => {
              set(x);
              run(0);
              tick(0);
            }}
            key={x}
          >
            {x}
          </button>
        ))}
      </div>
      {mode === "Resilience" && (
        <label>
          Response scenario
          <select
            value={scenario}
            onChange={(e) => {
              choose(e.target.value);
              run(0);
              tick(0);
            }}
          >
            {["Temporary failure", "Rate limited", "Success"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      {mode === "Concurrency" ? (
        <>
          <p>
            Three independent 600 ms waits overlap when concurrent; sequential
            waits add together.
          </p>
          {["Sequential", "Concurrent"].map((x, i) => (
            <label key={x}>
              {x} · {Math.round(Math.min(elapsed, i ? 600 : 1800))} ms
              <progress value={elapsed} max={i ? 600 : 1800} />
            </label>
          ))}
        </>
      ) : (
        <ol className="steps">
          {stages.map((x, i) => (
            <li className={start && elapsed >= i * 450 ? "lit" : ""} key={i}>
              {x}
            </li>
          ))}
        </ol>
      )}
      <button
        className="primary"
        onClick={() => {
          tick(0);
          run(performance.now());
        }}
      >
        Run simulation →
      </button>
    </section>
  );
}
