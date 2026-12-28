import { createServer } from "node:http";
import { bookOfTheDay, newNames } from "./moved.js";
import { newCatalogue } from "./catalogue.js";

const server = createServer((req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");

  // The old addresses are yours.

  newCatalogue(req, res);
});

server.listen(process.env.PORT, () => console.log("The catalogue is open"));
