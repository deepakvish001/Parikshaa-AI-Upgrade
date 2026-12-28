import express from "express";

export function createApp({ sms }) {
  const parcels = new Map([
    ["MDU-41", { phone: "90000 00041", status: "on the way" }],
    ["MDU-42", { phone: "90000 00042", status: "on the way" }],
  ]);

  async function tellSender(slip, name) {
    try {
      await sms.send(parcels.get(slip).phone, `${slip} was given to ${name}`);
      return true;
    } catch {
      return false;
    }
  }

  const app = express();
  app.use(express.json());

  app.param("slip", (req, res, next, slip) => {
    if (!parcels.has(slip)) return res.status(404).json({ error: "no such parcel" });
    next();
  });

  app.get("/parcels/:slip", (req, res) => {
    const { slip } = req.params;
    res.json({ slip, status: parcels.get(slip).status });
  });

  app.post("/parcels/:slip/delivered", async (req, res) => {
    const { slip } = req.params;
    const { receivedBy } = req.body;
    const parcel = parcels.get(slip);

    if (!receivedBy) return res.status(400).json({ error: "who received it?" });
    if (parcel.status === "delivered") return res.status(409).json({ error: "delivered already" });

    parcel.status = "delivered";
    const smsSent = await tellSender(slip, receivedBy);
    res.json({ slip, status: parcel.status, smsSent });
  });

  return app;
}
