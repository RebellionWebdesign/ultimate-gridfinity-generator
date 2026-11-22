import { describe, expect, it } from "vitest";
import { pathToContours, pathToSubpaths, strokeContours, styleValue } from "./svg";

describe("styleValue: the inline style of an SVG element", () => {
  it("reads a property out of a style attribute", () => {
    const style = "fill:none;fill-rule:nonzero;stroke:rgb(22,23,21);stroke-width:3px;";
    expect(styleValue(style, "fill")).toBe("none");
    expect(styleValue(style, "fill-rule")).toBe("nonzero");
    expect(styleValue(style, "stroke")).toBe("rgb(22,23,21)");
  });

  it("does not take a property whose name only ends the same way", () => {
    expect(styleValue("stroke-fill:red;fill-opacity:0", "fill")).toBeNull();
  });

  it("ignores case and spaces, and a missing style", () => {
    expect(styleValue(" Fill : NONE ; x:1", "fill")).toBe("none");
    expect(styleValue(null, "fill")).toBeNull();
    expect(styleValue("", "fill")).toBeNull();
    expect(styleValue("broken", "fill")).toBeNull();
  });

  it("reads the colour of a filled shape as it is", () => {
    expect(styleValue("fill:rgb(194,219,87);fill-rule:nonzero;", "fill")).toBe(
      "rgb(194,219,87)",
    );
  });
});

const box = (contours: [number, number][][]) => {
  const pts = contours.flat();
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

describe("strokes become shapes (owner, 22 November 2026)", () => {
  it("a path keeps its open lines: a cross is two lines of two points", () => {
    const lines = pathToSubpaths("M20,3L20,37M3,20L37,20");
    expect(lines).toHaveLength(2);
    expect(lines.every((l) => !l.closed && l.points.length === 2)).toBe(true);
    // as a fill an open line of two points has no area, as before
    expect(pathToContours("M20,3L20,37M3,20L37,20")).toEqual([]);
  });

  it("Z closes a line and the closing point is not repeated", () => {
    const [square] = pathToSubpaths("M0,0L10,0L10,10L0,10L0,0Z");
    expect(square?.closed).toBe(true);
    expect(square?.points).toHaveLength(4);
  });

  it("a straight stroke is a rectangle as wide as the stroke, flat at the ends", () => {
    const polygons = strokeContours(
      [
        [0, 0],
        [10, 0],
      ],
      false,
      2,
    );
    expect(polygons).toHaveLength(1);
    expect(box(polygons)).toEqual([0, -1, 10, 1]);
  });

  it("round caps add half a stroke width at each end", () => {
    const polygons = strokeContours(
      [
        [0, 0],
        [10, 0],
      ],
      false,
      2,
      true,
    );
    const [x0, , x1] = box(polygons);
    expect(x0).toBeCloseTo(-1, 6);
    expect(x1).toBeCloseTo(11, 6);
  });

  it("a closed stroke goes around: the outline of a square is a frame 1 wider on each side", () => {
    const polygons = strokeContours(
      [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 10],
      ],
      true,
      2,
    );
    const [x0, y0, x1, y1] = box(polygons);
    expect([x0, y0, x1, y1]).toEqual([-1, -1, 11, 11]);
    // four sides and four round joins
    expect(polygons).toHaveLength(8);
  });

  it("a stroke without width or a line without length gives nothing", () => {
    expect(
      strokeContours(
        [
          [0, 0],
          [5, 0],
        ],
        false,
        0,
      ),
    ).toEqual([]);
    expect(
      strokeContours(
        [
          [1, 1],
          [1, 1],
        ],
        false,
        2,
      ),
    ).toEqual([]);
    expect(strokeContours([[1, 1]], false, 2)).toEqual([]);
  });
});
