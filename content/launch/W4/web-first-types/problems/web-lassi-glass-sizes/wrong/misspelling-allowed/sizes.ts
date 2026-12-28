/** The glasses on the shelf. */
export type Size = "small" | "meduim" | "Large" | "medium" | "large";

/** The lassis on the board. */
export type Taste = "plain" | "sweet" | "salty" | "salted";

/** The price of one glass, in rupees. */
export function price(size: Size): number {
  if (size === "small") return 30;
  if (size === "meduim") return 45;
  if (size === "large") return 60;
  return 0;
}

/** What goes on top. */
export function onTop(taste: Taste): string {
  if (taste === "plain") return "nothing";
  if (taste === "sweet") return "malai";
  if (taste === "salty") return "roasted cumin";
  return "not on the list";
}

/** The next glass up. The large one stays large. */
export function bigger(size: Size): Size {
  if (size === "small") return "medium";
  if (size === "medium") return "Large";
  return size;
}
