import React, { useEffect, useState } from "react";
import { motionOn, setMotion } from "../lib/motion.js";

export function useMotion() {
  const [on, setOn] = useState(motionOn);
  useEffect(() => {
    const sync = () => setOn(motionOn());
    window.addEventListener("motionchange", sync);
    return () => window.removeEventListener("motionchange", sync);
  }, []);
  return on;
}

export default function MotionToggle({ label }) {
  const on = useMotion();
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => setMotion(!on, true)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d={on ? "M2 12c2.5-7 4.5-7 6.7 0s4.3 7 6.7 0 4.2-7 6.6 0" : "M2 12h20"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
