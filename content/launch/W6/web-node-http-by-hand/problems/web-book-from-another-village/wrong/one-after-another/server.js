import { createServer } from "node:http";
import { villages } from "./villages.js";

function send(res, status, value) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
}

// What one village says: "yes" with its copies, "no", or "unknown" if it could not be asked.
async function ask(village, title) {
  const address = new URL("/books", village.url);
  address.searchParams.set("title", title);
  try {
    const response = await fetch(address);
    if (response.status === 404) return { village: village.name, says: "no" };
    if (!response.ok) return { village: village.name, says: "unknown" };
    const { copies } = await response.json();
    return { village: village.name, says: "yes", copies };
  } catch {
    // No answer at all, or one that is not JSON.
    return { village: village.name, says: "unknown" };
  }
}

const server = createServer(async (req, res) => {
  const { pathname, searchParams } = new URL(req.url, "http://localhost");
  if (pathname !== "/find") return send(res, 404, { error: "There is no such address" });

  const title = searchParams.get("title");
  if (!title) return send(res, 400, { error: "Which book?" });

  // ask never fails, so one village cannot spoil the answers of the others.
  const answers = [];
  for (const village of villages) answers.push(await ask(village, title));
  send(res, 200, {
    title,
    found: answers
      .filter(({ says }) => says === "yes")
      .map(({ village, copies }) => ({ village, copies })),
    couldNotAsk: answers.filter(({ says }) => says === "unknown").map(({ village }) => village),
  });
});

server.listen(process.env.PORT, () => console.log("The book desk is open"));
