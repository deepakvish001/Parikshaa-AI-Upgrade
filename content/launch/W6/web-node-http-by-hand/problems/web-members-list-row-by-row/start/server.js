import { createServer } from "node:http";
import { count, startCounting, thinLine } from "./line.js";
import { sendMembers } from "./members.js";

// highWaterMark: when 1024 bytes wait at the line, res.write answers false.
const server = createServer({ highWaterMark: 1024 }, (req, res) => {
  if (req.url === "/members") {
    startCounting();
    return sendMembers(res);
  }
  const known = req.url === "/stats";
  res.writeHead(known ? 200 : 404, { "content-type": "application/json" });
  res.end(JSON.stringify(known ? count : { error: "There is no such address" }));
});

server.on("connection", thinLine);
server.listen(process.env.PORT, () => console.log("The members' register is open"));
