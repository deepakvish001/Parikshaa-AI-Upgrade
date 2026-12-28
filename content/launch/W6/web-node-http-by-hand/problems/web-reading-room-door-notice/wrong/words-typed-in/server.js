import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("Reading room: open 9 am to 7 pm.\nReading is free. A locker costs ₹5 a day.");
});

server.listen(process.env.PORT, () => console.log("The notice is up"));
