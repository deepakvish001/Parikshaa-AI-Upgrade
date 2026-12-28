import express, { Router } from "express";
import { sell } from "./service.js";

// The Sunday till sends a line of text: "1x2 3x1" is two copies of book 1 and one of book 3.
// It gets a line of text back: "SOLD 330", or "NO" and the code of the error.
export const till = Router();

till.post("/", express.text(), async (req, res) => {
  const lines = String(req.body ?? "").split(" ").filter(Boolean).map((part) => {
    const [bookId, copies] = part.split("x").map(Number);
    return { bookId, copies };
  });
  res.type("text");
  try {
    const sale = await sell(lines);
    res.send(`SOLD ${sale.total}`);
  } catch (error) {
    res.send(`NO ${error.code}`);
  }
});
