import React from "react";
import { NandutiMark } from "./Nanduti.jsx";

/** Encaje enorme y tenue que gira al fondo de la sección mientras se baja. */
export default function Watermark({ side = "right" }) {
  return (
    <div className={`watermark ${side}`} aria-hidden="true">
      <NandutiMark />
    </div>
  );
}
