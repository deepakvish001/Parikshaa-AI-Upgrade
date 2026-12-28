const page = (title, main, script = "") => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title><link rel="stylesheet" href="/clinic.css"></head>
<body>
<main>
<h1>${title}</h1>
${main}
</main>
${script && `<script>${script}</script>`}
</body>
</html>`;

export const messagePage = (text) => page(text, `<p><a href="/">To the first page</a></p>`);

export const widgetPage = (slots) => page("Free today", `<ul>${slots.map((slot) => `<li>${slot}</li>`).join("")}</ul>`);

export const homePage = () =>
  page("Opening hours", `<p>Monday to Saturday, 10:00 to 19:00</p>
<button onclick="print()">Print</button>`);

export const visitPage = ({ advice }) =>
  page("The doctor's advice", `${advice}
<button onclick="bigger()">Bigger letters</button>`, `
function bigger() {
  document.querySelector("main").classList.toggle("big");
}
`);
