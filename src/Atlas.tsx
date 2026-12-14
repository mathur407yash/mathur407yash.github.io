import React, { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
const Moving = lazy(() => import("./Moving"));
export default function Atlas() {
  const [live, set] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const mq = matchMedia(
      "(min-width: 800px) and (prefers-reduced-motion: no-preference)",
    );
    function sync() {
      set(mq.matches);
    }
    const id = setTimeout(sync, 900);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", sync);
    };
  }, []);
  return (
    <motion.figure
      className="atlas"
      initial={false}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.22 }}
    >
      <figcaption>
        <span>FIG. 01</span> DISTRIBUTED SYSTEM
      </figcaption>
      <svg
        viewBox="0 0 500 360"
        role="img"
        aria-label="Exploded axonometric study of gateway, compute and storage layers"
      >
        <defs>
          <pattern
            id="mesh"
            width="17"
            height="17"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M17 0H0V17"
              fill="none"
              stroke="#68beef"
              strokeWidth=".6"
            />
          </pattern>
          <linearGradient id="glass" x2="1" y2="1">
            <stop stopColor="#0c3e55" />
            <stop offset=".5" stopColor="#18658b" />
            <stop offset="1" stopColor="#101d40" />
          </linearGradient>
        </defs>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={"translate(245 " + (239 - i * 61) + ")"}>
            <path
              d="M-123 0 0 -66 123 0 0 66Z"
              fill="url(#glass)"
              stroke="#68cbea"
            />
            <path
              d="m-123 0 123 66 123 -66v9L0 76 -123 9Z"
              fill="#0a243c"
              stroke="#3683a8"
            />
            <g transform="matrix(.9 .48 -.9 .48 0 -65)">
              <rect width="136" height="136" fill="url(#mesh)" />
              {[25, 64, 100].map((k) => (
                <g key={k}>
                  <path
                    d={"M" + k + " 10v38h20v50h-10v29"}
                    stroke="#7cecff"
                    strokeWidth="1.8"
                    fill="none"
                  />
                  <circle cx={k} cy="10" r="3" fill="#c6ffff" />
                </g>
              ))}
            </g>
          </g>
        ))}
        <g fill="none" stroke="#71cee4" strokeDasharray="3 6">
          <path d="M122 116v127m246-127v127M245 182v122" />
        </g>
        <g fill="#99b7c7" fontFamily="monospace" fontSize="10">
          <text x="363" y="70">
            GATEWAY
          </text>
          <text x="380" y="182">
            COMPUTE
          </text>
          <text x="363" y="275">
            STORAGE
          </text>
        </g>
      </svg>
      {live && (
        <Suspense fallback={null}>
          <Moving />
        </Suspense>
      )}
      <div className="atlasfoot">
        <span>AXONOMETRIC VIEW</span>
        <span>YM / SYS—01</span>
      </div>
    </motion.figure>
  );
}
