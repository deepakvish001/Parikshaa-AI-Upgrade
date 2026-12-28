import { basename } from "node:path";
import express from "express";
import { fares, passes, places } from "./data.js";

const app = express();

function notFound(req, res) {
  res.status(404).set("Cache-Control", "no-store").json({ error: "Not found" });
}

app.get("/fares", (req, res) => {
  res.set("Cache-Control", "public, max-age=3600").json(fares);
});

app.get("/passes/:no", (req, res) => {
  res.set("Cache-Control", "private, max-age=60");
  const pass = passes.get(req.params.no);
  if (!pass) return res.status(404).json({ error: "Not found" });
  res.json(pass);
});

app.get("/buses/:no/place", (req, res) => {
  const place = places.get(req.params.no);
  if (!place) return notFound(req, res);
  res.set("Cache-Control", "no-store").json(place);
});

// app.4f2a91.js: new contents get a new name, so this name never changes its contents.
const HASHED = /\.[0-9a-f]{6}\./;

app.use(
  express.static("public", {
    setHeaders(res, path) {
      res.set("Cache-Control", HASHED.test(basename(path)) ? "public, max-age=31536000, immutable" : "no-cache");
    },
  }),
);

app.use(notFound);

app.listen(process.env.PORT, () => console.log("The bus site is open"));
