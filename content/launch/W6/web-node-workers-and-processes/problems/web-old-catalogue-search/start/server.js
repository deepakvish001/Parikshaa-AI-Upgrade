import { createServer } from "node:http";
import { search } from "./catalogue.js";

async function answer(url) {
  const { pathname, searchParams } = new URL(url, "http://localhost");
  if (pathname !== "/search") return [404, { error: "There is no such address" }];
  const text = searchParams.get("text");
  if (!text) return [400, { error: "Which text?" }];
  try {
    return [200, await search(text)];
  } catch (error) {
    console.error(error);
    return [502, { error: "The old catalogue did not answer" }];
  }
}

const server = createServer(async (req, res) => {
  const [status, value] = await answer(req.url);
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
});

server.listen(process.env.PORT, () => console.log("The search is open"));
