// Draws the decorative wave at two levels of detail for the homepage.
import { writeFileSync } from "node:fs";

function point(u, v) {
  const ridge = 0.57 + 0.11 * Math.sin(v * 4.7);
  const crest = Math.exp(-((u - ridge) ** 2 * 44 + (v - 0.48) ** 2 * 8));
  const trough = Math.exp(-((u - 0.32) ** 2 * 55 + (v - 0.56) ** 2 * 10));
  const ripple = Math.sin(u * 12 - v * 5) * 13 + Math.cos(u * 18 + v * 4) * 5;

  return {
    x: 617 + (u - 0.5) * (560 + v * 505) + v * 285,
    y: 165 + v * 277 - u * 102 - crest * 218 + trough * 75 + ripple * (0.5 + v * 0.5),
    crest,
  };
}

const path = (points) =>
  points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

function landscape({ rows, columns, mobile }) {
  const terrain = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column) => point(column / (columns - 1), row / (rows - 1))),
  );
  const lines = terrain
    .map((row, index) => {
      const highlight = index % (mobile ? 4 : 6) === 2;
      return `<path d="${path(row)}" stroke-width="${highlight ? 1.85 : 1}" opacity="${highlight ? 0.82 : 0.39}"/>`;
    })
    .join("");
  const rails = Array.from({ length: 7 }, (_, index) => {
    const column = Math.round((index * (columns - 1)) / 6);
    return `<path d="${path(terrain.map((row) => row[column]))}" stroke-width=".8" opacity=".25"/>`;
  }).join("");
  const dots = terrain
    .flatMap((row, rowIndex) =>
      row.flatMap(({ x, y, crest }, column) => {
        const highlight =
          (column === Math.round(columns * 0.64) || column === Math.round(columns * 0.76)) &&
          rowIndex % 4 === 2;
        if (mobile && !highlight && (rowIndex + column) % 5 !== 0) return [];
        const radius = highlight ? 3.5 : crest > 0.45 ? 1.35 : 0.85;
        const opacity = highlight ? 0.9 : crest > 0.45 ? 0.54 : 0.25;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius}" opacity="${opacity}"/>`;
      }),
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="130 -95 1130 595">
  <defs>
    <linearGradient id="trace" x1="280" y1="260" x2="1120" y2="150" gradientUnits="userSpaceOnUse">
      <stop stop-color="#6e91ff" stop-opacity="0"/>
      <stop offset=".29" stop-color="#6e91ff" stop-opacity=".55"/>
      <stop offset=".56" stop-color="#a9e7ff"/>
      <stop offset=".8" stop-color="#6e91ff"/>
      <stop offset="1" stop-color="#6e91ff" stop-opacity=".22"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#trace)" stroke-linecap="round" stroke-linejoin="round">${rails}${lines}</g>
  <g fill="url(#trace)">${dots}</g>
</svg>\n`;
}

writeFileSync(
  new URL("../public/images/signal.svg", import.meta.url),
  landscape({
    rows: 24,
    columns: 43,
    mobile: false,
  }),
);
writeFileSync(
  new URL("../public/images/signal-mobile.svg", import.meta.url),
  landscape({
    rows: 15,
    columns: 26,
    mobile: true,
  }),
);
