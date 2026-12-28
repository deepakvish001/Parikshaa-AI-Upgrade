import http from "node:http";
import { createRunner } from "./runner.js";

const app = createRunner();
const tickets = createRunner();

const fares = { Aluva: 40, Kaloor: 15, Fort: 25 };
const sold = [];
let paper = 2;

const send = (res, status, data) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
};

async function readJson(req, res, next) {
  let text = "";
  for await (const piece of req) text += piece;
  req.body = JSON.parse(text);
  next();
}

function knownStop(req, res, next) {
  if (Object.hasOwn(fares, req.body.to)) next();
  else send(res, 400, { error: "No such stop" });
}

async function takePaper() {
  if (paper === 0) throw new Error("No paper");
  paper -= 1;
}

app.use((req, res, next) => {
  res.setHeader("x-machine", "Vyttila-3");
  next();
});
app.get("/fares", (req, res) => send(res, 200, fares));

tickets.get("/", (req, res) => send(res, 200, sold));
tickets.post("/", readJson, knownStop, async (req, res) => {
  await takePaper();
  const ticket = { no: sold.length + 1, to: req.body.to, rupees: fares[req.body.to] };
  sold.push(ticket);
  send(res, 201, ticket);
});
tickets.get("/lamp", () => {
  throw new Error("Lamp wire 7 is loose");
});
app.use("/tickets", tickets);

app.use((error, req, res, next) => {
  if (error.message === "No paper") send(res, 503, { error: "Put in a new paper roll" });
  else next(error);
});

http.createServer(app).listen(process.env.PORT);
