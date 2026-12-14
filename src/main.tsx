import React, { Suspense, lazy, useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  Sun,
  Moon,
  Command,
  MessageCircle,
  X,
  FileText,
  MapPin,
  Github,
  Linkedin,
  Code2,
  Mail,
  Braces,
} from "lucide-react";
import { socials, nav, resume, email } from "./profile";
import Atlas from "./Atlas";
import Lab from "./Lab";
import { Background, Projects, Credentials, Contact } from "./Sections";
import "./style.css";
const analyticsToken = import.meta.env.VITE_CF_ANALYTICS_TOKEN;
if (
  analyticsToken &&
  /^[a-f0-9]{32}$/i.test(analyticsToken) &&
  navigator.doNotTrack !== "1"
) {
  window.addEventListener(
    "load",
    () => {
      const beacon = document.createElement("script");
      beacon.defer = true;
      beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
      beacon.dataset.cfBeacon = JSON.stringify({ token: analyticsToken });
      document.head.append(beacon);
    },
    { once: true },
  );
}
const Assistant = lazy(() => import("./Assistant"));
function App() {
  const [light, theme] = useState(() =>
      localStorage.getItem("theme")
        ? localStorage.getItem("theme") === "light"
        : matchMedia("(prefers-color-scheme:light)").matches,
    ),
    [menu, toggle] = useState(false),
    [active, mark] = useState("home"),
    [modal, setModal] = useState(""),
    [search, query] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);
  function switchTheme() {
    theme(!light);
    localStorage.setItem("theme", light ? "dark" : "light");
  }
  function open(k: string) {
    query("");
    setModal(k);
    dialog.current?.showModal();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("Commands");
      }
      if (e.key === "Escape") toggle(false);
    }
    function scroll() {
      const d = document.documentElement;
      d.style.setProperty(
        "--progress",
        String(scrollY / Math.max(1, d.scrollHeight - innerHeight)),
      );
      const section = [...document.querySelectorAll("main section[id]")]
        .reverse()
        .find((s) => s.getBoundingClientRect().top < innerHeight * 0.45);
      mark(section?.id ?? "home");
    }
    document.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      document.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  const commands: Record<string, () => void> = Object.fromEntries(
    [...nav, "Lab"].map((k) => [k, () => (location.hash = k.toLowerCase())]),
  );
  Object.assign(commands, {
    "Download résumé": () =>
      document.querySelector<HTMLAnchorElement>("#download")?.click(),
    GitHub: () => location.assign(socials.GitHub),
    LinkedIn: () => location.assign(socials.LinkedIn),
    "Copy email": () => navigator.clipboard.writeText(email),
    "Switch theme": switchTheme,
    "Ask Yash": () => open("Ask Yash"),
  });
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="bar">
          <a href="#home" aria-label="Yash Mathur home" className="brand">
            <img src={import.meta.env.BASE_URL + "ym.svg"} alt="" /> Yash Mathur
          </a>
          <nav aria-label="Primary" className={menu ? "opened" : ""}>
            {nav.map((k) => (
              <a
                aria-current={
                  active === k.toLowerCase() ? "location" : undefined
                }
                href={"#" + k.toLowerCase()}
                onClick={() => toggle(false)}
                key={k}
              >
                {k}
              </a>
            ))}
          </nav>
          <div className="controls">
            <button aria-label="Switch theme" onClick={switchTheme}>
              {light ? <Moon /> : <Sun />}
            </button>
            <button
              aria-label="Command palette"
              onClick={() => open("Commands")}
            >
              <Command />
            </button>
            <a className="navresume" href={resume}>
              Résumé ↗
            </a>
            <button
              className="hamb"
              aria-label="Toggle navigation"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home">
          <div>
            <small className="available">
              <i /> OPEN TO OPPORTUNITIES
            </small>
            <h1>
              Yash
              <br />
              <em>Mathur.</em>
            </h1>
            <h2>Software Engineer</h2>
            <p>
              I build reliable Java backend systems and explore what’s next in
              cloud engineering and applied AI.
            </p>
            <div className="links">
              <a className="primary" href="#projects">
                View my work <ArrowDown />
              </a>
              <a id="download" href={resume} download>
                <FileText /> Download résumé
              </a>
            </div>
            <div className="social">
              {Object.entries(socials).map(([k, v], i) => {
                const Icon = [Github, Linkedin, Code2, Braces, Mail][i];
                return (
                  <a key={k} href={v} aria-label={k} title={k}>
                    <Icon />
                  </a>
                );
              })}
              <span />
              <a href="#contact">
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </div>
          <Atlas />
          <div className="herofoot">
            <span>
              <MapPin /> Bengaluru, India
            </span>
            <span>JAVA BACKEND　/　CLOUD　/　APPLIED AI</span>
          </div>
        </section>
        <Background />
        <Projects />
        <Lab />
        <Credentials />
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} Yash Mathur{" "}
        <a href="#home">Back to top ↑</a>
      </footer>
      <button className="ask" onClick={() => open("Ask Yash")}>
        <MessageCircle /> Ask Yash
      </button>
      <dialog
        ref={dialog}
        aria-label={modal}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {modal === "Commands" ? (
          <>
            <h2>Commands</h2>
            <label>
              Find an action
              <input
                autoFocus
                value={search}
                onChange={(e) => query(e.target.value)}
              />
            </label>
            {Object.entries(commands)
              .filter(([k]) => k.toLowerCase().includes(search.toLowerCase()))
              .map(([k, fn]) => (
                <button
                  className="command"
                  key={k}
                  onClick={() => {
                    dialog.current?.close();
                    fn();
                  }}
                >
                  {k} ↗
                </button>
              ))}
          </>
        ) : (
          <Suspense fallback={<p>Opening…</p>}>
            {modal && <Assistant />}
          </Suspense>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
