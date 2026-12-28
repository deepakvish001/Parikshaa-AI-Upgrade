import { createServer } from "node:http";
import { count, overTheThinLine, startCounting } from "./line.js";
import { sendMembers } from "./members.js";

const server = createServer((req, res) => {
  if (req.url === "/members") {
    startCounting();
    return sendMembers(overTheThinLine(res));
  }
  const known = req.url === "/stats";
  res.writeHead(known ? 200 : 404, { "content-type": "application/json" });
  res.end(JSON.stringify(known ? count : { error: "There is no such address" }));
});

server.listen(process.env.PORT, () => console.log("The members' register is open"));
