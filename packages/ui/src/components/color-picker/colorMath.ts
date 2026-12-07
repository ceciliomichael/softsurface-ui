export type ColorFormat = "hex" | "rgb" | "hsl";
export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}
export interface Hsva {
  h: number;
  s: number;
  v: number;
  a: number;
}
export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));
export function parseHex(value: string): Rgba | undefined {
  if (!/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) return;
  let digits = value.slice(1);
  if (digits.length < 5) digits = [...digits].map((c) => c + c).join("");
  return {
    r: parseInt(digits.slice(0, 2), 16),
    g: parseInt(digits.slice(2, 4), 16),
    b: parseInt(digits.slice(4, 6), 16),
    a: digits.length === 8 ? parseInt(digits.slice(6, 8), 16) / 255 : 1,
  };
}
export function toHex(color: Rgba, alpha = false) {
  const channels = [
    color.r,
    color.g,
    color.b,
    ...(alpha ? [color.a * 255] : []),
  ];
  return (
    "#" +
    channels
      .map((v) =>
        Math.round(clamp(v, 0, 255))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}
export function rgbToHsv({ r, g, b, a }: Rgba): Hsva {
  const R = r / 255,
    G = g / 255,
    B = b / 255,
    max = Math.max(R, G, B),
    min = Math.min(R, G, B),
    d = max - min;
  let h = 0;
  if (d) {
    if (max === R) h = (G - B) / d;
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s: max ? d / max : 0, v: max, a };
}
export function hsvToRgb({ h, s, v, a }: Hsva): Rgba {
  h = ((h % 360) + 360) % 360;
  const c = v * s,
    x = c * (1 - Math.abs(((h / 60) % 2) - 1)),
    m = v - c;
  const rgb =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return {
    r: (rgb[0] + m) * 255,
    g: (rgb[1] + m) * 255,
    b: (rgb[2] + m) * 255,
    a,
  };
}
function hslToRgb(h: number, s: number, l: number, a: number): Rgba {
  const v = l + s * Math.min(l, 1 - l);
  return hsvToRgb({ h, s: v === 0 ? 0 : 2 * (1 - l / v), v, a });
}
export function parseColor(value: string): Rgba | undefined {
  const hex = parseHex(value.trim());
  if (hex) return hex;
  const match =
    /^(rgb|rgba|hsl|hsla)\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(%?)\s*,\s*(\d+(?:\.\d+)?)(%?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)$/i.exec(
      value.trim(),
    );
  if (!match) return;
  const [, mode, c1, c2, p2, c3, p3, alpha] = match;
  const a = alpha === undefined ? 1 : Number(alpha),
    x = Number(c1),
    y = Number(c2),
    z = Number(c3);
  if (a < 0 || a > 1) return;
  if (mode.toLowerCase().startsWith("rgb")) {
    if (p2 || p3 || [x, y, z].some((v) => v < 0 || v > 255)) return;
    return { r: x, g: y, b: z, a };
  }
  if (p2 !== "%" || p3 !== "%" || y > 100 || z > 100) return;
  return hslToRgb(x, y / 100, z / 100, a);
}
export function formatColor(color: Rgba, format: ColorFormat, alpha = false) {
  if (format === "hex") return toHex(color, alpha);
  const a = Number(color.a.toFixed(3));
  if (format === "rgb")
    return (
      (alpha ? "rgba(" : "rgb(") +
      [
        Math.round(color.r),
        Math.round(color.g),
        Math.round(color.b),
        ...(alpha ? [a] : []),
      ].join(", ") +
      ")"
    );
  const { h, s, v } = rgbToHsv(color),
    l = v * (1 - s / 2),
    sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return (
    (alpha ? "hsla(" : "hsl(") +
    [
      Math.round(h),
      Math.round(sl * 100) + "%",
      Math.round(l * 100) + "%",
      ...(alpha ? [a] : []),
    ].join(", ") +
    ")"
  );
}
