// The brand spectrum, teal to violet. t runs 0..1; anything coloured by position (mark rays, process steps) samples it.
export const spectrum = (t: number) => `oklch(0.78 0.15 ${(185 + 110 * t).toFixed(1)})`;
