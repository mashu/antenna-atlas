// Low-level SVG primitives shared by every antenna diagram.
// Each returns a fragment of SVG markup. They reference the global
// `.a-*` classes defined in globals.css so colours stay themeable.
// Coordinate system is a 280 x 160 viewBox; ground sits at y = 142.

export const GY = 142;

/** Ground line with hatch ticks between x1 and x2. */
export function gnd(x1: number, x2: number, y = GY): string {
  let t = '';
  for (let x = x1 + 4; x < x2; x += 9) {
    t += `<line class="a-tick" x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 5}"/>`;
  }
  return `<line class="a-gnd" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>${t}`;
}

/** Vertical support/mast from a base up to yTop. */
export function mast(x: number, yTop: number, yBase = GY): string {
  return `<line class="a-mast" x1="${x}" y1="${yBase}" x2="${x}" y2="${yTop}"/>`;
}

/** Feedpoint node. */
export function feed(x: number, y: number): string {
  return `<circle class="a-feed" cx="${x}" cy="${y}" r="3.6"/>`;
}

/** Caption text. */
export function lbl(x: number, y: number, t: string, c = 'a-txt', anc = 'start'): string {
  return `<text class="${c}" x="${x}" y="${y}" text-anchor="${anc}">${t}</text>`;
}

/** Labelled component box (TX, balun, ATU, transformer ratio…). */
export function box(x: number, y: number, w: number, h: number, t: string): string {
  return (
    `<rect class="a-box" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>` +
    `<text class="a-boxt" x="${x + w / 2}" y="${y + h / 2 + 3}">${t}</text>`
  );
}

/** Terminating resistor symbol. */
export function resbox(x: number, y: number, t = 'R'): string {
  return (
    `<rect class="a-res" x="${x}" y="${y}" width="16" height="9" rx="1"/>` +
    `<text class="a-txt2" x="${x + 8}" y="${y + 7}" text-anchor="middle">${t}</text>`
  );
}

/** Direction arrow with a filled head. */
export function arrow(x1: number, y1: number, x2: number, y2: number): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 8;
  const ax = x2 - h * Math.cos(a - 0.42);
  const ay = y2 - h * Math.sin(a - 0.42);
  const bx = x2 - h * Math.cos(a + 0.42);
  const by = y2 - h * Math.sin(a + 0.42);
  return (
    `<line class="a-dir" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
    `<polygon class="a-head" points="${x2},${y2} ${ax},${ay} ${bx},${by}"/>`
  );
}
