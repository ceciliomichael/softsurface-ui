import { describe, expect, it } from "vitest";
import {
  resolveZoom,
  panCamera,
  wheelPanDelta,
  zoomCamera,
  pinchCamera,
  touchGeometry,
} from "../src/components/diagram/viewer/viewportGeometry";

describe("diagram viewport geometry", () => {
  it("preserves the world point under a moving pinch midpoint", () => {
    const a = touchGeometry({ x: 20, y: 30 }, { x: 80, y: 30 });
    const b = touchGeometry({ x: 10, y: 60 }, { x: 130, y: 60 });
    expect(b.distance / a.distance).toBe(2);
    const center = { x: 40, y: -20 };
    const next = pinchCamera(center, a.center, b.center, 0.5, 1);
    expect(next.x + b.center.x).toBeCloseTo((center.x + a.center.x) * 2);
    expect(next.y + b.center.y).toBeCloseTo((center.y + a.center.y) * 2);
    expect(pinchCamera(next, b.center, a.center, 1, 0.5)).toEqual(center);
  });
  const natural = { width: 1200, height: 900 };
  const viewport = { width: 600, height: 400 };
  it("fits both dimensions without enlarging small diagrams", () => {
    expect(resolveZoom("fit", natural, viewport, false)).toBeCloseTo(376 / 900);
    expect(
      resolveZoom("fit", { width: 100, height: 100 }, viewport, false),
    ).toBe(1);
    expect(resolveZoom("auto", natural, viewport, false)).toBe(0.85);
    expect(resolveZoom("auto", natural, viewport, true)).toBe(1);
  });
  it("preserves the world point under the cursor when zooming", () => {
    const center = { x: -80, y: 120 },
      anchor = { x: 40, y: -65 };
    const next = zoomCamera(center, anchor, 0.5, 1.5);
    expect((next.x + anchor.x) / 1.5).toBeCloseTo((center.x + anchor.x) / 0.5);
    expect((next.y + anchor.y) / 1.5).toBeCloseTo((center.y + anchor.y) / 0.5);
  });
  it("allows unrestricted reversible camera movement", () => {
    for (const direction of [-1, 1]) {
      const delta = { x: direction * 5000, y: direction * 4000 };
      const moved = panCamera({ x: 0, y: 0 }, delta);
      expect(moved).toEqual(delta);
      expect(panCamera(moved, { x: -delta.x, y: -delta.y })).toEqual({
        x: 0,
        y: 0,
      });
    }
  });
  it("normalizes pixel, line and page wheel movement without changing scale", () => {
    const event = {
      deltaX: 2,
      deltaY: -3,
      deltaMode: 0,
      shiftKey: false,
      ctrlKey: false,
    };
    expect(wheelPanDelta(event, viewport)).toEqual({ x: 2, y: -3 });
    expect(wheelPanDelta({ ...event, deltaMode: 1 }, viewport)).toEqual({
      x: 32,
      y: -48,
    });
    expect(wheelPanDelta({ ...event, deltaMode: 2 }, viewport)).toEqual({
      x: 1200,
      y: -1200,
    });
    expect(
      wheelPanDelta(
        { ...event, deltaX: 0, shiftKey: true, deltaMode: 2 },
        viewport,
      ),
    ).toEqual({ x: -1800, y: 0 });
    expect(
      wheelPanDelta(
        { ...event, deltaX: 0, shiftKey: true, ctrlKey: true },
        viewport,
      ),
    ).toEqual({ x: 0, y: -3 });
  });
});
