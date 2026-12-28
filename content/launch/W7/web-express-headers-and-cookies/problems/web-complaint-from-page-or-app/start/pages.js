const page = (title, body) => `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>${title}</title></head>
  <body>
    <h1>${title}</h1>
    ${body}
  </body>
</html>`;

export const formPage = page(
  "Write a complaint",
  `<form method="post" action="/complaints">
      <p><label>Bus <input name="bus" required></label></p>
      <p><label>What happened? <textarea name="text" required></textarea></label></p>
      <p><button>Send</button></p>
    </form>`,
);

// Puts what it is given into the page as it is: whoever calls it must make the words safe first.
export function complaintPage({ id, bus, text }) {
  return page(`Complaint ${id}`, `<p>Bus: ${bus}</p>\n    <p>${text}</p>`);
}
