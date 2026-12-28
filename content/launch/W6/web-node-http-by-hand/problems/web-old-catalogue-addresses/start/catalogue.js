// The new catalogue. It answers /books/<name> and /search, and 404 for every other address.
export function newCatalogue(req, res) {
  const { pathname, searchParams } = new URL(req.url, "http://localhost");
  const book = /^\/books\/([a-z0-9-]+)$/.exec(pathname);

  let status = 200;
  let answer = { error: "There is no such page" };
  if (book !== null) answer = { book: book[1] };
  else if (pathname === "/search") answer = { search: Object.fromEntries(searchParams) };
  else status = 404;

  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(answer));
}
