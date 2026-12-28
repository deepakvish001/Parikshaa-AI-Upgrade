const page = (title, main, script = "") => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title><link rel="stylesheet" href="/clinic.css"></head>
<body>
<main>
<h1>${title}</h1>
${main}
</main>
${script}
</body>
</html>`;

const ourScript = (code) => `<script>${code}</script>`;

export const messagePage = (text) => page(text, `<p><a href="/">To the first page</a></p>`);

export const widgetPage = (slots) => page("Free today", `<ul>${slots.map((slot) => `<li>${slot}</li>`).join("")}</ul>`);

export const homePage = () =>
  page("Opening hours", `<p>Monday to Saturday, 10:00 to 19:00</p>
<button id="print">Print</button>`, ourScript(`
document.querySelector("#print").addEventListener("click", () => window.print());
`));

export const visitPage = ({ advice }) =>
  page("The doctor's advice", `${advice}
<button id="bigger">Bigger letters</button>`, ourScript(`
document.querySelector("#bigger").addEventListener("click", () => {
  document.querySelector("main").classList.toggle("big");
});
`));
