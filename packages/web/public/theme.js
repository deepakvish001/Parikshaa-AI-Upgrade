// On the server's pages (packages/api/src/public-html.ts), before anything is drawn: light or dark as this device's learner
// chose it in Learn (LearnApp.tsx keeps the same key), dark until they do. `js` lets the parts that need a script show.
document.documentElement.classList.add("js");
try {
  if (localStorage.getItem("parikshaa.learn.theme") === "light") document.documentElement.dataset.theme = "light";
} catch {
  // No storage: dark, as Learn opens.
}
// The home page carries its own typefaces (packages/api/src/public-fonts.ts `CARRIED`): made here, they are in the first paint.
try {
  for (const [family, weight, unicodeRange, file] of JSON.parse(document.getElementById("faces")?.textContent ?? "[]"))
    document.fonts.add(new FontFace(family, Uint8Array.from(atob(file), (c) => c.charCodeAt(0)), { weight, unicodeRange }));
} catch {
  // The stylesheet has them too, a moment later.
}
