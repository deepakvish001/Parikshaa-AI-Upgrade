// On the server's pages (packages/api/src/public-html.ts), before anything is drawn: light or dark as this device's learner
// chose it in Learn (LearnApp.tsx keeps the same key), dark until they do. `js` lets the parts that need a script show.
document.documentElement.classList.add("js");
try {
  if (localStorage.getItem("parikshaa.learn.theme") === "light") document.documentElement.dataset.theme = "light";
} catch {
  // No storage: dark, as Learn opens.
}
