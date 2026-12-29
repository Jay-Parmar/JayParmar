import { describe, expect, it } from 'vitest';
import { weavePaths } from '../../src/lib/weave';

describe('woven layers', () => {
  it('moves in a continuous loop', () => {
    const rest = weavePaths(0);
    expect(weavePaths(Math.PI / 2).mesh).not.toBe(rest.mesh);
    expect(weavePaths(Math.PI * 2)).toEqual(rest);
  });

  it('keeps both ends fixed and every knot on its wire', () => {
    for (const phase of [0, 1, 2, 3, 4, 5]) {
      const { mesh, knots } = weavePaths(phase);
      const points = knots.match(/\d+\.\d+,\d+\.\d+/g) ?? [];
      expect(points).toContain('10.0,94.0');
      expect(points).toContain('358.0,114.0');
      for (const point of points) expect(mesh).toContain(point);
    }
  });
});
