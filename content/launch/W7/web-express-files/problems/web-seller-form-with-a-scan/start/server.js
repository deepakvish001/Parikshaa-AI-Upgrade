import express from "express";
import { folder, list, quiet } from "./disk.js";
import takeForm from "./form.js";
import { all } from "./listings.js";

const app = express();

// The whole body is collected here: `req.body` is a Buffer with its bytes, or undefined when there are none.
app.post("/listings", express.raw({ type: () => true, limit: 20_000 }), takeForm);
app.get("/listings", (req, res) => res.json(all()));

// A scan by the name it has on the disk, and what lies on the disk once no save is under way.
app.use("/scans", express.static(folder));
app.get("/folder", async (req, res) => {
  await quiet();
  res.json({ files: await list() });
});

app.listen(process.env.PORT, () => console.log("Sellers may send their forms"));
