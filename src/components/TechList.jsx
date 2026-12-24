import React from "react";

/** Lista de tecnologías. `en` traduce las que no se escriben igual en inglés. */
export default function TechList({ items, en }) {
  return (
    <ul className="tech">
      {items.map((item) => (
        <li key={item}>{en?.[item] ?? item}</li>
      ))}
    </ul>
  );
}
