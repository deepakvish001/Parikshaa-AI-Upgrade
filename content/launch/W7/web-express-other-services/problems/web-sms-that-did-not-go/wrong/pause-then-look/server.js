import { randomUUID } from "node:crypto";
import express from "express";
import { pause } from "./pause.js";
import { SMS_URL } from "./sms-company.js";

const MOST_TRIES = 3;
const LONGEST_PAUSE = 5000;
const app = express();
app.use(express.json());

app.post("/reminders", async (req, res) => {
  // One key for all tries: the company can see that they are the same SMS.
  const key = randomUUID();
  const noAnswer = (tries) => res.status(502).json({ error: "The SMS company does not answer", tries });

  for (let tries = 1; ; tries += 1) {
    let answer = null; // stays null when the line breaks
    try {
      answer = await fetch(`${SMS_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(req.body),
      });
    } catch (error) {
      console.error(`Try ${tries}: ${error.message}`);
    }

    if (answer?.status === 201) {
      const { id } = await answer.json();
      return res.status(201).json({ id, tries });
    }
    if (answer?.status === 400) return res.status(400).json({ error: "The SMS company refuses this", tries });

    const canHelp = answer === null || answer.status === 429 || answer.status === 503;
    if (!canHelp) return noAnswer(tries);

    const asked = answer?.headers.get("retry-after");
    await pause(asked ? Math.min(Number(asked) * 1000, LONGEST_PAUSE) : 200 * tries);
    if (tries === MOST_TRIES) return noAnswer(tries);
  }
});

app.listen(process.env.PORT, () => console.log("Reminders are on"));
