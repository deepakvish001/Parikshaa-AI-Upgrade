// The page "What our patients say".
// `entries` are as the patients typed them, `q` is what somebody typed into the search box.
export function wallPage(entries, q) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>What our patients say</title></head>
<body>
<h1>What our patients say</h1>
<form action="/">
  <label>Search <input name="q" value="${safe(q)}"></label> <button>Find</button>
</form>
${entries.map(card).join("\n")}
<form method="post" action="/words">
  <label>Name <input name="name" required></label>
  <label>Your words <textarea name="words" required></textarea></label>
  <label>Your web page <input name="site"></label>
  <button>Put it on the wall</button>
</form>
</body>
</html>`;
}

const card = ({ name, words, site }) => `<article aria-label="Words of ${safe(name)}">
  <h2>${safe(name)}</h2>
  <p>${safe(words)}</p>
  ${site === "" ? "" : `<p>Web: ${webLink(site)}</p>`}
</article>`;

const webLink = (site) => (isWebAddress(site) ? `<a href="${safe(site)}">${safe(site)}</a>` : safe(site));

function isWebAddress(text) {
  return URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol);
}

const CODES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Any text, written so that HTML shows it and never obeys it. */
const safe = (text) => text.replace(/[&<>"']/g, (char) => CODES[char]);
