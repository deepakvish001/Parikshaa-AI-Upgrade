import { createServer } from "node:http";
import { bookOfTheDay, newNames } from "./moved.js";
import { newCatalogue } from "./catalogue.js";

function redirect(res, status, location) {
  res.writeHead(status, { location });
  res.end();
}

const server = createServer((req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");

  if (pathname.startsWith("/card/")) {
    const name = newNames.get(pathname.slice("/card/".length));
    // An unknown number goes on to the new catalogue, which answers 404.
    if (name !== undefined) return redirect(res, 301, `/books/${name}`);
  }
  if (pathname === "/search.php") return redirect(res, 301, `/search${search}`);
  if (pathname === "/book-of-the-day") return redirect(res, 301, `/books/${bookOfTheDay}`);

  newCatalogue(req, res);
});

server.listen(process.env.PORT, () => console.log("The catalogue is open"));
