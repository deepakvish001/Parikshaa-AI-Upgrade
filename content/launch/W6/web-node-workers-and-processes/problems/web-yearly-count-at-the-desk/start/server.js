import { createServer } from "node:http";
import { askTheBell, hangUpTheBell } from "./bell.js";
import { yearlyCount } from "./desk.js";

async function answer(path) {
  if (path === "/bell") return [200, askTheBell()];
  const found = /^\/count\/(\d+)$/.exec(path);
  if (found === null) return [404, { error: "There is no such address" }];
  try {
    return [200, await yearlyCount(Number(found[1]))];
  } catch (error) {
    return [404, { error: error.message }];
  }
}

const server = createServer(async (req, res) => {
  const [status, value] = await answer(req.url);
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
});

server.listen(process.env.PORT, () => {
  hangUpTheBell();
  console.log("The desk is open");
});
