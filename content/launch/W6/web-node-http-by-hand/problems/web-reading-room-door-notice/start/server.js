import { createServer } from "node:http";
import { notice } from "./notice.js";

const server = createServer((req, res) => {
  // This function runs once for every request. Change the answer below.
  res.writeHead(404);
  res.end("The door is still empty");
});

server.listen(process.env.PORT, () => console.log("The notice is up"));
