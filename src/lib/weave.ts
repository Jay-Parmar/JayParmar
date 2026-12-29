function grid(divisions: number) {
  const steps = Array.from({ length: divisions + 1 }, (_, i) => i / divisions);
  return steps.map((v) => steps.map((u) => {
    const x = 210 * u + 138 * v;
    const arc = Math.PI * x / 348;
    return {
      x: (10 + x).toFixed(1),
      y: 94 + 68 * u - 48 * v - 17 * Math.sin(2 * arc),
      along: 19 * Math.sin(2 * arc) + 15 * Math.sin(Math.PI * u) * Math.cos(Math.PI * v),
      across: 27 * Math.sin(3 * arc) + 12 * Math.cos(Math.PI * u) * Math.sin(Math.PI * v),
    };
  }));
}

const fullGrid = grid(24);
const compactGrid = grid(16);

/** Bend the mesh between the two fixed ends of each layer. */
export function weavePaths(phase: number, compact = false) {
  const points = compact ? compactGrid : fullGrid;
  const along = Math.cos(phase);
  const across = Math.sin(phase);
  const rows = points.map((row) => row.map((p) =>
    `${p.x},${(p.y - p.along * along - p.across * across).toFixed(2)}`
  ));
  const columns = rows.map((_, i) => rows.map((row) => row[i]));
  const last = rows.length - 1;
  const edge = [...rows[0], ...columns[last], ...rows[last].slice().reverse(), ...columns[0].slice().reverse()];
  const knots = [];
  for (let i = 0; i <= last; i += 4) {
    for (let j = 0; j <= last; j += 4) knots.push(`M${rows[i][j]}h0`);
  }

  return {
    skin: `M${edge.join(' ')}Z`,
    mesh: [...rows, ...columns].map((wire) => `M${wire.join(' ')}`).join(' '),
    selvedge: `M${rows[0].join(' ')}`,
    knots: knots.join(' '),
  };
}
