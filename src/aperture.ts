// Geometry for the coreshift mark: rays curving outward from a central ring.
// Shared by the live hero mark and scripts/mark.ts so every size draws from one definition.

export type Aperture = { twist: number; hole: number };
/** Ray count and stroke weight. Small sizes need fewer, heavier rays or the mark turns to fuzz. */
export type Build = { rays: number; stroke: number };

export const REST: Aperture = { twist: 0.45, hole: 17 };
export const CLOSED: Aperture = { twist: 0, hole: 13 };

export const FULL: Build = { rays: 16, stroke: 7 };
export const SMALL: Build = { rays: 10, stroke: 14 };

const REACH = 86;

const pt = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

/** Spectrum position for ray i, out and back around the ring so there is no seam. */
export const rayTone = (i: number, { rays }: Build) => 1 - Math.abs((i / rays) * 2 - 1);

/** One open path per ray in a -100..100 viewBox, meant to be stroked with round caps. */
export function rayPaths({ twist, hole }: Aperture, { rays }: Build): string[] {
  const mid = (hole + REACH) / 2;
  return Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2 - Math.PI / 2;
    return `M${pt(hole, a)}Q${pt(mid, a + twist * 0.15)} ${pt(REACH, a + twist)}`;
  });
}
