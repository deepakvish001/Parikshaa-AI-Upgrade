const SIGNS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Text made ready to stand in a page, between tags or in an attribute. */
export const escape = (text) => String(text).replace(/[&<>"']/g, (sign) => SIGNS[sign]);

export const page = (title, body) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title>
    <link rel="icon" href="data:,">
    <link rel="stylesheet" href="/style.css">
    <script type="module" src="/app.js"></script>
  </head>
  <body>
    ${body}
  </body>
</html>`;

export const townsOf = (notes) => [...new Set(notes.map((note) => note.town))].sort();
