/** Ease the scroll offset slowly enough that the wave always moves forward. */
export function weaveMotion() {
  let phase = 0;
  let offset = 0;
  return (elapsed: number, scroll: number) => {
    const dt = Math.min(elapsed, 40);
    phase += dt * 2 * Math.PI / 7000;
    offset += (scroll * 0.4 - offset) * (1 - Math.exp(-dt / 850));
    return phase + offset;
  };
}

export interface Point {
  x: number;
  y: number;
}

/** Each row, column and knot shares the same moving points. */
export function createWeave(compact: boolean) {
  const divisions = compact ? 12 : 16;
  const steps = Array.from({ length: divisions + 1 }, (_, i) => i / divisions);
  const rows = steps.map((v) => steps.map((u) => {
    const x = 210 * u + 138 * v;
    const arc = Math.PI * x / 348;
    return {
      x: 10 + x,
      y: 0,
      rest: 94 + 68 * u - 48 * v - 17 * Math.sin(2 * arc),
      along: 19 * Math.sin(2 * arc) + 15 * Math.sin(Math.PI * u) * Math.cos(Math.PI * v),
      across: 27 * Math.sin(3 * arc) + 12 * Math.cos(Math.PI * u) * Math.sin(Math.PI * v),
    };
  }));
  const columns = rows.map((_, i) => rows.map((row) => row[i]));
  const edge = [...rows[0], ...columns[divisions], ...rows[divisions].slice().reverse(), ...columns[0].slice().reverse()];
  const knots = [];
  for (let i = 0; i <= divisions; i += 4) {
    for (let j = 0; j <= divisions; j += 4) knots.push(rows[i][j]);
  }

  const points = rows.flat();
  function bend(phase: number) {
    const along = Math.cos(phase);
    const across = Math.sin(phase);
    for (const p of points) p.y = p.rest - p.along * along - p.across * across;
  }

  bend(0);
  return { rows, columns, edge, knots, bend };
}

/** Build the static SVG for first paint and reduced motion. */
export function weavePaths(phase: number, compact = false) {
  const weave = createWeave(compact);
  weave.bend(phase);
  const point = (p: Point) => `${p.x.toFixed(1)},${p.y.toFixed(2)}`;
  const path = (wire: Point[]) => `M${wire.map(point).join(' ')}`;
  return {
    skin: `${path(weave.edge)}Z`,
    mesh: [...weave.rows, ...weave.columns].map(path).join(' '),
    selvedge: path(weave.rows[0]),
    knots: weave.knots.map((p) => `M${point(p)}h0`).join(' '),
  };
}
