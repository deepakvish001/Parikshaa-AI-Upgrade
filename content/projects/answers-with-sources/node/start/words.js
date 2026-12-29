// The words of a text that say something. It is finished, and the same everywhere, so that everybody counts alike.
const SMALL = new Set("a an and are at be by can do does exactly for from how i in is it much my of on or quickly roughly surely the to was we what when where which who will with".split(" "));

/** Lower case, letters a to z and digits only, without the small words. A word may come twice. */
export const wordsOf = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((word) => !SMALL.has(word));
