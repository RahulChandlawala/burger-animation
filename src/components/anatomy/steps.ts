/** The layers in the order they land, bottom first. */
export const steps = [
  { name: "The base", note: "Toasted and buttered. Holds it all up." },
  { name: "The patty", note: "Pressed thin on a roaring hot griddle." },
  { name: "The cheese", note: "Melts the moment it lands." },
  { name: "The sauce", note: "Ketchup and mustard, no holding back." },
  { name: "The greens", note: "A bit of crunch to keep you honest." },
  { name: "The toppings", note: "Ripe tomato and sharp pickles." },
  { name: "The lid", note: "Sesame on top. You're ready." },
];

/** Share of the scroll spent stacking; the rest shows the finished burger. */
const STACKING = 0.82;

/**
 * How many layers have landed at a given scroll progress (0 to 1).
 * The base starts in place, and fractions mean a layer is still falling.
 */
export function layersAt(progress: number) {
  return 1 + Math.min(progress / STACKING, 1) * (steps.length - 1);
}
