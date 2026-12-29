import { createWeave, type Point } from './weave';

function trace(path: Path2D, points: Point[]) {
  path.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) path.lineTo(points[i].x, points[i].y);
}

type Stop = [number, string];

export interface NetLayout {
  width: number;
  height: number;
  compact: boolean;
  colors: string[];
  fabric: Stop[];
  threads: Stop[];
}

export interface NetUpdate {
  layout?: NetLayout;
  playing?: boolean;
  turn?: number;
  selected?: number;
}

function gradient(paint: CanvasGradient, stops: Stop[]) {
  for (const [offset, color] of stops) paint.addColorStop(offset, color);
  return paint;
}

function painter(ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, layout: NetLayout) {
  ctx.canvas.width = layout.width;
  ctx.canvas.height = layout.height;
  ctx.setTransform(layout.width / 362, 0, 0, layout.height / 328, 0, 0);

  const weave = createWeave(layout.compact);
  const wires = [...weave.rows, ...weave.columns];
  const fabric = gradient(ctx.createLinearGradient(10, 0, 323, 118), layout.fabric);
  const threads = gradient(ctx.createLinearGradient(10, 49, 358, 118), layout.threads);
  const base = layout.fabric[0][1];
  const opacity = [1, 1, 1];

  return (angle: number, selected: number, fade = 1) => {
    weave.bend(angle);
    const skin = new Path2D();
    trace(skin, weave.edge);
    skin.closePath();
    const mesh = new Path2D();
    for (const wire of wires) trace(mesh, wire);
    const edge = new Path2D();
    trace(edge, weave.rows[0]);
    const knots = new Path2D();
    for (const p of weave.knots) {
      knots.moveTo(p.x + 1.1, p.y);
      knots.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
    }

    ctx.clearRect(0, 0, 362, 328);
    for (let i = 2; i >= 0; i--) {
      const color = layout.colors[selected === i ? 0 : i];
      const target = selected < 0 || selected === i ? 1 : 0.35;
      opacity[i] += (target - opacity[i]) * fade;
      ctx.save();
      ctx.translate(0, i * 66);
      ctx.globalAlpha = opacity[i];
      ctx.fillStyle = i === 0 ? fabric : base;
      ctx.fill(skin);
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.95;
      ctx.stroke(skin);
      ctx.strokeStyle = i === 0 ? threads : color;
      ctx.lineWidth = 0.65;
      ctx.globalAlpha *= 0.8;
      ctx.stroke(mesh);
      ctx.globalAlpha = opacity[i];
      ctx.lineWidth = 1.6;
      ctx.stroke(edge);
      ctx.fillStyle = color;
      ctx.fill(knots);
      ctx.restore();
    }
  };
}

/** Run the same animation on the worker or in a browser without OffscreenCanvas. */
export function animateNet(canvas: HTMLCanvasElement | OffscreenCanvas, ready: () => void) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  let draw: ReturnType<typeof painter> | undefined;
  let selected = -1;
  let phase = 0;
  let turn = 0;
  let target = 0;
  let previous = 0;
  let frame = 0;

  function tick(now: number) {
    const elapsed = previous ? Math.min(now - previous, 100) : 0;
    previous = now;
    phase = (phase + elapsed * 2 * Math.PI / 7000) % (2 * Math.PI);
    turn += (target - turn) * (1 - Math.exp(-elapsed / 100));
    draw?.(phase + turn, selected, 1 - Math.exp(-elapsed / 80));
    frame = requestAnimationFrame(tick);
  }

  return (update: NetUpdate) => {
    const first = !draw;
    if (update.layout) draw = painter(ctx, update.layout);
    if (update.selected !== undefined) selected = update.selected;
    if (update.turn !== undefined) target = update.turn;
    if (!draw) return;
    if (update.layout || (!frame && update.selected !== undefined)) draw(phase + turn, selected);
    if (first) ready();
    if (update.playing === false) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    } else if (update.playing && !frame) {
      frame = requestAnimationFrame(tick);
    }
  };
}
