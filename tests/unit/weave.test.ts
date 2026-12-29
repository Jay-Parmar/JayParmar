import { describe, expect, it } from 'vitest';
import { weavePaths } from '../../src/lib/weave';

describe.each([false, true])('woven layers (compact: %s)', (compact) => {
  it('moves in a continuous loop', () => {
    const rest = weavePaths(0, compact);
    expect(weavePaths(Math.PI / 2, compact).mesh).not.toBe(rest.mesh);
    expect(weavePaths(Math.PI * 2, compact)).toEqual(rest);
  });

  it('keeps both ends fixed and every knot on its wire', () => {
    for (const phase of [0, 1, 2, 3, 4, 5]) {
      const { mesh, knots } = weavePaths(phase, compact);
      const points = knots.match(/\d+\.\d+,\d+\.\d+/g) ?? [];
      const positions = points.map((point) => point.split(',').map(Number));
      expect(positions).toContainEqual([10, 94]);
      expect(positions).toContainEqual([358, 114]);
      for (const point of points) expect(mesh).toContain(point);
    }
  });

  it('keeps all three layers inside the drawing throughout the loop', () => {
    for (let i = 0; i < 32; i++) {
      const { mesh } = weavePaths(i * Math.PI / 16, compact);
      const heights = [...mesh.matchAll(/,(-?[\d.]+)/g)].map((match) => Number(match[1]));
      expect(Math.min(...heights)).toBeGreaterThan(1);
      expect(Math.max(...heights) + 2 * 66).toBeLessThan(327);
    }
  });
});

it('draws fewer wires on narrow screens', () => {
  const wires = (compact: boolean) => weavePaths(0, compact).mesh.split('M').length - 1;
  expect(wires(true)).toBeLessThan(wires(false));
});
