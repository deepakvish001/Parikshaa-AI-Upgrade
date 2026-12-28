import express from "express";
import { addPrint, findCertificate, findPrint, turn } from "./printer.js";

const app = express();
app.use(express.json());

const notFound = (res, error) => res.status(404).json({ error });

// Stands last at an address: whatever comes this far used a method that the address does not know.
function only(...methods) {
  const allow = methods.join(", ");
  return (req, res) => {
    res.status(405).set("Allow", allow).json({ error: `This address knows only ${allow}` });
  };
}

// The printer's own record, in the words of our API.
function toAnswer(print) {
  const { id, state: status } = print;
  if (status === "printed") return { id, status, certificate: `/certificates/${print.certificateId}` };
  if (status === "failed") return { id, status, reason: print.problem };
  return { id, status };
}

app
  .route("/prints")
  .post((req, res) => {
    const print = addPrint(req.body);
    res.status(201).location(`/prints/${print.id}`).json(toAnswer(print));
  })
  .all(only("POST"));

app
  .route("/prints/:id")
  .get((req, res) => {
    const print = findPrint(Number(req.params.id));
    if (print === undefined) return notFound(res, "No such print");
    res.json(toAnswer(print));
  })
  .all(only("GET", "HEAD"));

app
  .route("/certificates/:id")
  .get((req, res) => {
    const certificate = findCertificate(Number(req.params.id));
    if (certificate === undefined) return notFound(res, "No such certificate");
    res.json(certificate);
  })
  .all(only("GET", "HEAD"));

app
  .route("/printer/turn")
  .post((req, res) => {
    turn();
    res.status(204).end();
  })
  .all(only("POST"));

app.use((req, res) => notFound(res, "There is nothing at this address"));

app.listen(process.env.PORT, () => console.log("The print room is open"));
