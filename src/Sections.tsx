import Activity from "./Activity";
import React, { useState } from "react";
import {
  projects,
  github,
  skills,
  certs,
  socials,
  resume,
  email,
} from "./profile";
export function Projects() {
  const [filter, set] = useState("All");
  return (
    <section id="projects">
      <small>CASE STUDIES</small>
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="chips">
        {["All", "Backend", "Microservices", "AI and Python"].map((x) => (
          <button aria-pressed={filter === x} onClick={() => set(x)} key={x}>
            {x}
          </button>
        ))}
      </div>
      {projects
        .filter(
          (p) =>
            filter === "All" ||
            filter === p.category ||
            (filter === "Backend" && p.category === "Microservices"),
        )
        .map((p) => (
          <details key={p.repo} className="project">
            <summary>
              <small>{p.category}</small>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <span className="expand">＋</span>
            </summary>
            <h4>Engineering challenge</h4>
            <p>{p.problem}</p>
            <h4>Implementation</h4>
            <p>{p.solution}</p>
            {p.category === "Microservices" ? (
              <svg
                className="diagram"
                viewBox="0 0 400 138"
                role="img"
                aria-label="The gateway routes to user, hotel and rating services. Each service owns its own MySQL store."
              >
                <path
                  d="M82 68H106V22H130 M106 68H130 M106 68V114H130"
                  fill="none"
                  stroke="currentColor"
                />
                <rect x="2" y="50" width="80" height="36" rx="3" />
                <text x="42" y="72" textAnchor="middle">
                  API gateway
                </text>
                {p.nodes.slice(1).map((node, index) => (
                  <g key={node} transform={"translate(0 " + index * 46 + ")"}>
                    <rect x="130" y="4" width="106" height="36" rx="3" />
                    <text x="183" y="25" textAnchor="middle">
                      {node}
                    </text>
                    <path d="M236 22H266" stroke="currentColor" />
                    <rect x="266" y="4" width="128" height="36" rx="3" />
                    <text x="330" y="25" textAnchor="middle">
                      {node.split(" ")[0]} MySQL
                    </text>
                  </g>
                ))}
              </svg>
            ) : (
              <svg
                className="diagram"
                viewBox="0 0 400 88"
                role="img"
                aria-label={p.nodes.join(", ")}
              >
                {p.nodes.map((n, i) => (
                  <g key={n}>
                    <path
                      d={"M" + (45 + i * 100) + " 42h100"}
                      stroke="currentColor"
                    />
                    <rect
                      x={3 + i * 100}
                      y="21"
                      width="88"
                      height="40"
                      rx="3"
                    />
                    <text x={47 + i * 100} y="45" textAnchor="middle">
                      {n}
                    </text>
                  </g>
                ))}
              </svg>
            )}
            <p>{p.stack}</p>
            <a href={github + "/" + p.repo}>Explore source ↗</a>
          </details>
        ))}
    </section>
  );
}
export function Background() {
  const [after, set] = useState(true);
  return (
    <>
      <section id="about">
        <small>ABOUT</small>
        <h2>
          Backend first<span>.</span>
        </h2>
        <p className="lead">
          I’m a software engineer at Accenture in Bengaluru. I turn
          manufacturing workflows into Java services, from production counters
          to auditable event updates.
        </p>
        <p>
          Outside work I build distributed applications and asynchronous Python
          clients. My current focus is cloud-native engineering and applied AI:
          embeddings, retrieval and agents.
        </p>
        <div className="metrics">
          {[
            ["2+", "Years at Accenture"],
            ["16", "Global sites supported"],
            ["20+", "Manufacturing lines"],
          ].map(([n, l]) => (
            <div key={l}>
              <b>{n}</b>
              <small>{l}</small>
            </div>
          ))}
        </div>
      </section>
      <section id="experience">
        <small>EXPERIENCE</small>
        <h2>
          Accenture<span>.</span>
        </h2>
        <h3>Associate Software Engineer</h3>
        <p>October 2024 — Present · Bengaluru, India</p>
        <details open>
          <summary>Enterprise manufacturing analytics</summary>
          <ul>
            <li>
              Developed Java 17 and Spring MVC APIs across controller, service
              and repository layers with JPA, Hibernate and SQL Server.
            </li>
            <li>
              Built batch management, production counters, business validations
              and exception handling.
            </li>
            <li>
              Contributed to authorized self-service data reprocessing by line
              and date range, event editing and audit trails.
            </li>
            <li>
              Delivered updates via GitLab CI/CD, code reviews and REST API
              testing; investigated production issues and supported deployments.
            </li>
          </ul>
        </details>
        <article className="impact">
          <small>ENGINEERING IMPACT / ONE SITE</small>
          <h3>Fewer scheduled fetches.</h3>
          <p>
            Changing the polling interval from 1 to 10 seconds reduced scheduled
            fetch frequency by 90% while meeting approved freshness
            requirements.
          </p>
          <div className="chips">
            {["Before", "After"].map((x, i) => (
              <button
                key={x}
                aria-pressed={after === !!i}
                onClick={() => set(!!i)}
              >
                {x}
              </button>
            ))}
          </div>
          <strong>{after ? "360" : "3,600"} polls / hour</strong>
          <progress value={after ? 360 : 3600} max="3600" />
        </article>
      </section>
      <section id="skills">
        <small>TOOLKIT</small>
        <h2>
          Technical skills<span>.</span>
        </h2>
        <p>
          <strong>At work:</strong> Java, Spring, SQL Server and GitLab CI/CD.{" "}
          <strong>In projects:</strong> service discovery, OAuth2, MongoDB and
          async Python. <strong>Currently learning:</strong> cloud-native
          patterns, Kubernetes, AWS and generative AI.
        </p>
        {skills.map(([k, v]) => (
          <details key={k}>
            <summary>{k}</summary>
            <p>{v}</p>
            <a href={k === "Backend" ? "#experience" : "#projects"}>
              Explore related work →
            </a>
          </details>
        ))}
      </section>
    </>
  );
}
export function Credentials() {
  return (
    <section id="achievements">
      <small>DEVELOPER RECORD</small>
      <h2>
        Achievements<span>.</span>
      </h2>
      <div className="metrics">
        <div>
          <b>500+</b>
          <small>DSA problems solved</small>
        </div>
        <div>
          <b>1000+</b>
          <small>GeeksforGeeks score</small>
        </div>
        <div>
          <b>2</b>
          <small>Certifications</small>
        </div>
      </div>
      <div className="links">
        {Object.entries(socials)
          .filter(([k]) => ["GitHub", "LeetCode", "GeeksforGeeks"].includes(k))
          .map(([k, v]) => (
            <a key={k} href={v}>
              {k} ↗
            </a>
          ))}
      </div>
      <Activity />
      <h3>Credentials</h3>
      {certs.map(([k, v]) => (
        <p key={v}>
          <a
            href={
              "https://learn.microsoft.com/api/credentials/share/en-us/YashMathur-8455/" +
              v +
              "?sharingId=5A524F62A26AB06"
            }
          >
            {k} · Verify ↗
          </a>
        </p>
      ))}
      <h3>Education</h3>
      <p>
        B.E., Electronics and Communication Engineering
        <br />
        Nitte Meenakshi Institute of Technology · 2020–2024
      </p>
    </section>
  );
}
export function Contact() {
  const [msg, set] = useState("");
  const [sending, setSending] = useState(false);
  const formId = import.meta.env.VITE_FORMSPREE_ID;
  const hosted = typeof formId === "string" && /^[a-zA-Z0-9]+$/.test(formId);
  return (
    <section id="contact">
      <small>CONTACT</small>
      <h2>
        Let’s talk engineering<span>.</span>
      </h2>
      <p>Open to software engineering, backend and applied AI opportunities.</p>
      <div className="links">
        <a href={"mailto:" + email}>{email}</a>
        <button
          onClick={() =>
            navigator.clipboard.writeText(email).then(
              () => set("Email copied."),
              () => set("Copy the email address above manually."),
            )
          }
        >
          Copy email
        </button>
        <a href="tel:+918294153539">+91 8294153539</a>
      </div>
      <p>
        Bengaluru, Karnataka, India · <a href={socials.LinkedIn}>LinkedIn ↗</a>{" "}
        · <a href={github}>GitHub ↗</a>
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          if (f.get("website")) return;
          if (hosted) {
            if (sending) return;
            setSending(true);
            try {
              const response = await fetch("https://formspree.io/f/" + formId, {
                method: "POST",
                body: f,
                headers: { Accept: "application/json" },
              });
              set(
                response.ok
                  ? "Your message was accepted by the form provider."
                  : "The form provider did not accept your message. Please use the email link above.",
              );
            } catch {
              set(
                "Could not reach the form provider. Please use the email link above.",
              );
            } finally {
              setSending(false);
            }
            return;
          }
          location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent(String(f.get("subject"))) +
            "&body=" +
            encodeURIComponent(
              f.get("message") +
                "\n\n" +
                f.get("name") +
                " <" +
                f.get("email") +
                ">",
            );
          set("Draft requested. Review and send it in your email app.");
        }}
      >
        <div className="fields">
          {["Name", "Email", "Subject"].map((k) => (
            <label key={k}>
              {k}
              <input
                name={k.toLowerCase()}
                type={k === "Email" ? "email" : "text"}
                required
              />
            </label>
          ))}
        </div>
        <label>
          Message
          <textarea name="message" required rows={4} />
        </label>
        <input hidden tabIndex={-1} name="website" autoComplete="off" />
        <p>
          {hosted
            ? "Submitting shares your details with Formspree so your message can reach Yash."
            : "Your details stay in your browser until you send the email from your mail app."}
        </p>
        <button className="primary" disabled={sending}>
          {hosted
            ? sending
              ? "Sending…"
              : "Send message"
            : "Open email draft ↗"}
        </button>
      </form>
      <p role="status">{msg}</p>
      <details>
        <summary>View résumé</summary>
        <object data={resume} type="application/pdf" width="100%" height="520">
          <a href={resume}>Open original PDF</a>
        </object>
        <a download href={resume}>
          Download original résumé ↓
        </a>
      </details>
    </section>
  );
}
