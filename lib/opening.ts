// Colours of the opening envelope (dashboard → Opening → Envelope colors). The SVG artwork in components/IntroScene.tsx
// is drawn from the palette built here; light and dark tones are derived from the chosen colours.

export const OPENING_COLORS: { key: string; label: string; hint: string; def: string }[] = [
  { key: "envelope", label: "Envelope", hint: "The paper of the envelope and its flap", def: "#8fb3dc" },
  { key: "stripe1", label: "Liner stripe 1", hint: "Dark stripe inside the envelope", def: "#c7d9ee" },
  { key: "stripe2", label: "Liner stripe 2", hint: "Light stripe inside the envelope", def: "#f7faff" },
  { key: "petal", label: "Liner flowers", hint: "Peonies and leaves printed on the liner", def: "#a9c6e8" },
  { key: "ink", label: "Flower outlines", hint: "Line drawing of the liner flowers", def: "#4d6f9f" },
];

const HEX = /^#[0-9a-f]{6}$/i;

// Bouquets included with the site (public/decoration). Tall ones hang down the envelope's side automatically.
export const BOUQUETS: [src: string, name: string, tall: boolean][] = [
  ["/decoration/hydrangea-corner.webp", "Blue hydrangeas & white rose", false],
  ["/decoration/orchid-calla.webp", "Orchids & calla lilies", true],
  ["/decoration/peony-bouquet.webp", "Burgundy peonies", false],
];
/** The envelope's bouquet. "/decoration/peony-corner.webp" was the old default that earlier dashboard saves stored without
 *  anyone choosing it, so it now means "the default" (the orchids); the peonies are chosen as /decoration/peony-bouquet.webp. */
export const bouquetSrc = (v: string | undefined, def: string) => (v === "/decoration/peony-corner.webp" ? def : v ?? def);

/** Blend a #rrggbb colour toward white (t > 0) or black (t < 0). */
export function tint(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? 255 : 0, k = Math.abs(t);
  const ch = (v: number) => Math.round(v + (to - v) * k).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

/** Multiply a #rrggbb colour's channels (keeps a red a red when lightening it, unlike blending with white). */
const scale = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.min(255, Math.round(v * f)).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
};

export type OpeningPalette = ReturnType<typeof openingPalette>;

/** Colours for the envelope artwork; light and dark tones are derived from the chosen (or default) colours. */
export function openingPalette(colors: Record<string, string> | undefined) {
  const get = (k: string) => { const v = colors?.[k]; return v && HEX.test(v) ? v.toLowerCase() : OPENING_COLORS.find((c) => c.key === k)!.def; };
  const env = get("envelope"), petal = get("petal");
  return {
    env,
    envLight: tint(env, 0.05),
    envLighter: tint(env, 0.08),
    envShade: tint(env, -0.07),
    envDeep: tint(env, -0.11),
    edge: tint(env, 0.45),
    stripe1: get("stripe1"),
    stripe2: get("stripe2"),
    petal,
    petalLight: tint(petal, 0.2),
    ink: get("ink"),
  };
}
