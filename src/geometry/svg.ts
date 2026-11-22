// SVG upload: reads filled shapes into closed polygons (contours) that can be extruded,
// the same job OpenSCAD's `import()` does in the reference script. A stroke becomes a shape
// too: every segment of the line is widened to a polygon, the joins are round (owner,
// 22 November 2026: his icon is made of strokes). A file without any shape is reported with a
// message that says how to fix it (brand.md section 7). The pure parts work without a DOM; `parseSvg` needs
// `DOMParser` and therefore runs on the main thread, not in the worker.

export type Point = [number, number];
export type Contour = Point[];

export interface SvgShape {
  contours: Contour[];
  evenOdd: boolean;
}

export interface SvgShapes {
  shapes: SvgShape[];
  /** millimetres per SVG unit (OpenSCAD imports at 96 dpi: 25.4 / 96) */
  unitMm: number;
}

type Matrix = [number, number, number, number, number, number];
const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

const multiply = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

const apply = (m: Matrix, [x, y]: Point): Point => [
  m[0] * x + m[2] * y + m[4],
  m[1] * x + m[3] * y + m[5],
];

const numbers = (text: string): number[] =>
  (text.match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) ?? []).map(Number);

/**
 * One property of an inline `style` attribute (`fill:none;stroke:red`), lower case, or null.
 * Editors such as Affinity and Inkscape write fill and fill-rule this way, not as attributes.
 */
export const styleValue = (style: string | null, name: string): string | null => {
  for (const declaration of (style ?? "").split(";")) {
    const at = declaration.indexOf(":");
    if (at < 0) continue;
    if (declaration.slice(0, at).trim().toLowerCase() === name) {
      return declaration
        .slice(at + 1)
        .trim()
        .toLowerCase();
    }
  }
  return null;
};

/** Parses an SVG `transform` attribute into one matrix. */
export const parseTransform = (text: string | null): Matrix => {
  let result = IDENTITY;
  for (const [, name, args] of (text ?? "").matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = numbers(args ?? "");
    let m: Matrix = IDENTITY;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    switch (name) {
      case "matrix":
        if (v.length === 6) m = v as Matrix;
        break;
      case "translate":
        m = [1, 0, 0, 1, v[0] ?? 0, v[1] ?? 0];
        break;
      case "scale":
        m = [v[0] ?? 1, 0, 0, v[1] ?? v[0] ?? 1, 0, 0];
        break;
      case "rotate": {
        const a = rad(v[0] ?? 0);
        const rot: Matrix = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0];
        const [cx, cy] = [v[1] ?? 0, v[2] ?? 0];
        m = multiply(multiply([1, 0, 0, 1, cx, cy], rot), [1, 0, 0, 1, -cx, -cy]);
        break;
      }
      case "skewX":
        m = [1, 0, Math.tan(rad(v[0] ?? 0)), 1, 0, 0];
        break;
      case "skewY":
        m = [1, Math.tan(rad(v[0] ?? 0)), 0, 1, 0, 0];
        break;
    }
    result = multiply(result, m);
  }
  return result;
};

const bezier = (p0: Point, p1: Point, p2: Point, p3: Point, steps: number): Point[] => {
  const out: Point[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    out.push([
      u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
      u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
    ]);
  }
  return out;
};

/** Elliptical arc from `from` to `to` (SVG endpoint parameterisation), sampled. */
const arc = (
  from: Point,
  [rx0, ry0, rotation, large, sweep]: number[],
  to: Point,
  steps: number,
): Point[] => {
  let rx = Math.abs(rx0 ?? 0);
  let ry = Math.abs(ry0 ?? 0);
  if (rx === 0 || ry === 0 || (from[0] === to[0] && from[1] === to[1])) return [to];
  const phi = (((rotation ?? 0) % 360) * Math.PI) / 180;
  const [cosP, sinP] = [Math.cos(phi), Math.sin(phi)];
  const dx = (from[0] - to[0]) / 2;
  const dy = (from[1] - to[1]) / 2;
  const x1 = cosP * dx + sinP * dy;
  const y1 = -sinP * dx + cosP * dy;
  const lambda = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (lambda > 1) {
    rx *= Math.sqrt(lambda);
    ry *= Math.sqrt(lambda);
  }
  const num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
  const sign = large === sweep ? -1 : 1;
  const coef = sign * Math.sqrt(Math.max(0, num / den));
  const cx1 = (coef * rx * y1) / ry;
  const cy1 = (-coef * ry * x1) / rx;
  const cx = cosP * cx1 - sinP * cy1 + (from[0] + to[0]) / 2;
  const cy = sinP * cx1 + cosP * cy1 + (from[1] + to[1]) / 2;
  const angle = (ux: number, uy: number, vx: number, vy: number) =>
    Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const theta = angle(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry);
  let delta = angle(
    (x1 - cx1) / rx,
    (y1 - cy1) / ry,
    (-x1 - cx1) / rx,
    (-y1 - cy1) / ry,
  );
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  const out: Point[] = [];
  for (let i = 1; i <= steps; i++) {
    const a = theta + (delta * i) / steps;
    const [ex, ey] = [rx * Math.cos(a), ry * Math.sin(a)];
    out.push([cosP * ex - sinP * ey + cx, sinP * ex + cosP * ey + cy]);
  }
  out[out.length - 1] = to;
  return out;
};

const ARGS: Record<string, number> = {
  M: 2,
  L: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  T: 2,
  A: 7,
  Z: 0,
};

/** A line of the path: its points, and whether it ended with `Z`. */
export interface Subpath {
  points: Contour;
  closed: boolean;
}

/** SVG path data to closed contours (every subpath is closed, as a fill does). */
export const pathToContours = (d: string, steps = 16): Contour[] =>
  pathToSubpaths(d, steps)
    .map((sub) => sub.points)
    .filter((points) => points.length >= 3);

/** SVG path data to its subpaths, open ones as they are (for a stroke). */
export const pathToSubpaths = (d: string, steps = 16): Subpath[] => {
  const contours: Subpath[] = [];
  let current: Contour = [];
  let pos: Point = [0, 0];
  let start: Point = [0, 0];
  let lastControl: Point | null = null;
  let lastCommand = "";
  const finish = (closed = false) => {
    if (current.length >= 2) {
      // `Z` back to the first point: the closing point is not repeated
      const [first, last] = [current[0], current.at(-1)];
      if (closed && first && last && first[0] === last[0] && first[1] === last[1]) {
        current.pop();
      }
      contours.push({ points: current, closed });
    }
    current = [];
  };

  for (const [, letter, rest] of d.matchAll(
    /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g,
  )) {
    const cmd = letter ?? "";
    const upper = cmd.toUpperCase();
    const rel = cmd !== upper;
    let nums: number[];
    if (upper === "A") {
      // flags may be written without separators ("a1 1 0 011 1")
      nums = [];
      const tokens =
        (rest ?? "").match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?|[01]/g) ?? [];
      let k = 0;
      while (k < tokens.length) {
        const group = tokens.slice(k, k + 7).map(Number);
        nums.push(...group);
        k += 7;
      }
    } else {
      nums = numbers(rest ?? "");
    }
    const size = ARGS[upper] ?? 0;
    if (upper === "Z") {
      finish(true);
      pos = start;
      lastCommand = "Z";
      lastControl = null;
      continue;
    }
    for (let i = 0; i + size <= nums.length; i += size) {
      const a = nums.slice(i, i + size);
      const ox = rel ? pos[0] : 0;
      const oy = rel ? pos[1] : 0;
      let implicit = upper;
      if (upper === "M" && i > 0) implicit = "L";
      switch (implicit) {
        case "M": {
          finish();
          pos = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
          start = pos;
          current = [pos];
          lastControl = null;
          break;
        }
        case "L":
          pos = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
          current.push(pos);
          lastControl = null;
          break;
        case "H":
          pos = [(a[0] ?? 0) + ox, pos[1]];
          current.push(pos);
          lastControl = null;
          break;
        case "V":
          pos = [pos[0], (a[0] ?? 0) + oy];
          current.push(pos);
          lastControl = null;
          break;
        case "C": {
          const c1: Point = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
          const c2: Point = [(a[2] ?? 0) + ox, (a[3] ?? 0) + oy];
          const end: Point = [(a[4] ?? 0) + ox, (a[5] ?? 0) + oy];
          current.push(...bezier(pos, c1, c2, end, steps));
          lastControl = c2;
          pos = end;
          break;
        }
        case "S": {
          const c1: Point =
            lastControl && "CS".includes(lastCommand)
              ? [2 * pos[0] - lastControl[0], 2 * pos[1] - lastControl[1]]
              : pos;
          const c2: Point = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
          const end: Point = [(a[2] ?? 0) + ox, (a[3] ?? 0) + oy];
          current.push(...bezier(pos, c1, c2, end, steps));
          lastControl = c2;
          pos = end;
          break;
        }
        case "Q":
        case "T": {
          let c: Point;
          let end: Point;
          if (implicit === "Q") {
            c = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
            end = [(a[2] ?? 0) + ox, (a[3] ?? 0) + oy];
          } else {
            c =
              lastControl && "QT".includes(lastCommand)
                ? [2 * pos[0] - lastControl[0], 2 * pos[1] - lastControl[1]]
                : pos;
            end = [(a[0] ?? 0) + ox, (a[1] ?? 0) + oy];
          }
          // quadratic as cubic
          const c1: Point = [
            pos[0] + (2 / 3) * (c[0] - pos[0]),
            pos[1] + (2 / 3) * (c[1] - pos[1]),
          ];
          const c2: Point = [
            end[0] + (2 / 3) * (c[0] - end[0]),
            end[1] + (2 / 3) * (c[1] - end[1]),
          ];
          current.push(...bezier(pos, c1, c2, end, steps));
          lastControl = c;
          pos = end;
          break;
        }
        case "A": {
          const end: Point = [(a[5] ?? 0) + ox, (a[6] ?? 0) + oy];
          current.push(...arc(pos, a.slice(0, 5), end, steps));
          pos = end;
          lastControl = null;
          break;
        }
      }
      lastCommand = implicit;
    }
  }
  finish();
  return contours;
};

const rectContour = (x: number, y: number, w: number, h: number): Contour => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

const ellipseContour = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  n = 48,
): Contour =>
  Array.from({ length: n }, (_, i): Point => {
    const a = (2 * Math.PI * i) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });

/** A circle as a polygon, counter-clockwise. */
const disc = (cx: number, cy: number, r: number, n = 12): Contour =>
  Array.from({ length: n }, (_, i): Point => {
    const a = (2 * Math.PI * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

/**
 * The area a stroke covers, as polygons that overlap (fill them with the non-zero rule): a
 * rectangle over every segment and a disc at every join, so the corners are round; with
 * `roundCaps` also a disc at both ends of an open line (else the ends are flat).
 */
export const strokeContours = (
  points: Contour,
  closed: boolean,
  width: number,
  roundCaps = false,
): Contour[] => {
  const half = width / 2;
  const out: Contour[] = [];
  const count = points.length;
  if (count < 2 || !(half > 0)) return out;
  const last = closed ? count : count - 1;
  for (let i = 0; i < last; i++) {
    const a = points[i] as Point;
    const b = points[(i + 1) % count] as Point;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1e-9) continue;
    const nx = (-(b[1] - a[1]) / len) * half;
    const ny = ((b[0] - a[0]) / len) * half;
    out.push([
      [a[0] + nx, a[1] + ny],
      [b[0] + nx, b[1] + ny],
      [b[0] - nx, b[1] - ny],
      [a[0] - nx, a[1] - ny],
    ]);
  }
  for (let i = 0; i < count; i++) {
    const end = !closed && (i === 0 || i === count - 1);
    if (end && !roundCaps) continue;
    const p = points[i] as Point;
    out.push(disc(p[0], p[1], half));
  }
  return out;
};

export class SvgError extends Error {}

const attr = (el: Element, name: string): number =>
  Number(el.getAttribute(name) ?? 0) || 0;

/** Reads the SVG text; `fileName` only appears in error messages. */
export const parseSvg = (text: string, fileName: string): SvgShapes => {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  const root = doc.documentElement;
  if (root.localName !== "svg" || doc.querySelector("parsererror")) {
    throw new SvgError(
      `${fileName} is not a valid SVG file. Export it again from your vector editor as plain SVG, then upload it again.`,
    );
  }
  const shapes: SvgShape[] = [];

  /** What a child inherits from its parent: the paint. */
  interface Paint {
    fill: string;
    rule: string;
    stroke: string;
    width: number;
    roundCaps: boolean;
  }
  const lengthOf = (text: string | null): number | null => {
    const value = parseFloat(text ?? "");
    return Number.isFinite(value) ? value : null;
  };
  /** A polygon as drawn, counter-clockwise, so overlapping strokes add up under the non-zero rule. */
  const counterClockwise = (c: Contour): Contour => {
    let area = 0;
    c.forEach((p, i) => {
      const q = c[(i + 1) % c.length] as Point;
      area += p[0] * q[1] - q[0] * p[1];
    });
    return area < 0 ? [...c].reverse() : c;
  };

  const visit = (el: Element, parent: Matrix, inherited: Paint) => {
    if (
      ["defs", "clipPath", "mask", "symbol", "metadata", "title"].includes(el.localName)
    ) {
      return;
    }
    const style = el.getAttribute("style");
    if (styleValue(style, "display") === "none") return;
    const matrix = multiply(parent, parseTransform(el.getAttribute("transform")));
    // a style property wins over the attribute; both are inherited by the children
    const paint: Paint = {
      fill: styleValue(style, "fill") ?? el.getAttribute("fill") ?? inherited.fill,
      rule:
        styleValue(style, "fill-rule") ??
        el.getAttribute("fill-rule") ??
        inherited.rule,
      stroke:
        styleValue(style, "stroke") ?? el.getAttribute("stroke") ?? inherited.stroke,
      width:
        lengthOf(styleValue(style, "stroke-width")) ??
        lengthOf(el.getAttribute("stroke-width")) ??
        inherited.width,
      roundCaps:
        (styleValue(style, "stroke-linecap") ??
          el.getAttribute("stroke-linecap") ??
          (inherited.roundCaps ? "round" : "butt")) === "round",
    };
    let lines: Subpath[] = [];
    const closedLine = (points: Contour): Subpath[] => [{ points, closed: true }];
    switch (el.localName) {
      case "path":
        lines = pathToSubpaths(el.getAttribute("d") ?? "");
        break;
      case "rect":
        lines = closedLine(
          rectContour(
            attr(el, "x"),
            attr(el, "y"),
            attr(el, "width"),
            attr(el, "height"),
          ),
        );
        break;
      case "circle":
        lines = closedLine(
          ellipseContour(attr(el, "cx"), attr(el, "cy"), attr(el, "r"), attr(el, "r")),
        );
        break;
      case "ellipse":
        lines = closedLine(
          ellipseContour(
            attr(el, "cx"),
            attr(el, "cy"),
            attr(el, "rx"),
            attr(el, "ry"),
          ),
        );
        break;
      case "polygon":
      case "polyline": {
        const v = numbers(el.getAttribute("points") ?? "");
        const points: Contour = [];
        for (let i = 0; i + 1 < v.length; i += 2)
          points.push([v[i] ?? 0, v[i + 1] ?? 0]);
        lines = [{ points, closed: el.localName === "polygon" }];
        break;
      }
      case "line":
        lines = [
          {
            points: [
              [attr(el, "x1"), attr(el, "y1")],
              [attr(el, "x2"), attr(el, "y2")],
            ],
            closed: false,
          },
        ];
        break;
    }
    // the filled area: every line with three points or more, closed as a fill does
    const filled = lines.map((l) => l.points).filter((points) => points.length >= 3);
    if (filled.length > 0 && paint.fill.trim().toLowerCase() !== "none") {
      shapes.push({
        contours: filled.map((c) => c.map((pt) => apply(matrix, pt))),
        evenOdd: paint.rule === "evenodd",
      });
    }
    // the stroke: the lines widened, in the units of the file (the transform scales the width)
    const stroked = paint.stroke.trim().toLowerCase();
    if (stroked !== "none" && stroked !== "" && paint.width > 0) {
      for (const line of lines) {
        const polygons = strokeContours(
          line.points,
          line.closed,
          paint.width,
          paint.roundCaps,
        );
        if (polygons.length === 0) continue;
        shapes.push({
          contours: polygons.map((c) =>
            counterClockwise(c.map((pt) => apply(matrix, pt))),
          ),
          evenOdd: false,
        });
      }
    }
    for (const child of Array.from(el.children)) visit(child, matrix, paint);
  };
  visit(root, IDENTITY, {
    fill: "black",
    rule: "nonzero",
    stroke: "none",
    width: 1,
    roundCaps: false,
  });

  if (shapes.length === 0) {
    throw new SvgError(
      `${fileName} has no shapes to extrude. Check that it contains filled shapes or strokes, then upload the file again.`,
    );
  }

  // width / height in px against the viewBox, as OpenSCAD reads it
  const viewBox = numbers(root.getAttribute("viewBox") ?? "");
  const widthText = root.getAttribute("width") ?? "";
  const width = /^\s*[\d.]+\s*(px)?\s*$/.test(widthText) ? parseFloat(widthText) : NaN;
  const scale = viewBox[2] && Number.isFinite(width) ? width / viewBox[2] : 1;
  const unitMm = (25.4 / 96) * scale;
  return { shapes, unitMm };
};
