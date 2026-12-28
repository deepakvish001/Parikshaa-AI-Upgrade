// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { createPicker, type PickerOptions } from "./picker";
import { sets, type BangleSet } from "./shop";

const box = document.createElement("ul");

// No type named: texts. A type named: that one.
export const words: PickerOptions = { items: ["Small", "Large"], onPick: (word) => console.log(word.length) };
export const sizes: PickerOptions<number> = { items: [2.4, 2.6], onPick: (size) => console.log(size.toFixed(1)) };
export const lacs: PickerOptions<BangleSet> = { items: sets, text: (set) => set.name, onPick: (set) => console.log(set.price) };
createPicker(box, words);
createPicker(box, sizes);
createPicker(box, lacs);

// @ts-expect-error With no type named, the items are texts, not bangle sets.
export const setsAsWords: PickerOptions = { items: sets, onPick: () => {} };

// @ts-expect-error A text has no price.
export const priceOfWord: PickerOptions = { items: ["Small"], onPick: (word) => console.log(word.price) };

// @ts-expect-error The field is `name`, not `title`.
createPicker(box, { items: sets, text: (set) => set.title, onPick: () => {} });

// @ts-expect-error What is picked is a bangle set, and it has no `colour`.
createPicker(box, { items: sets, onPick: (set) => console.log(set.colour) });

// @ts-expect-error A picker that tells nobody is of no use: `onPick` must be there.
createPicker(box, { items: sets });
