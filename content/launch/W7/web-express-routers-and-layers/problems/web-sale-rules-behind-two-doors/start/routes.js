import { Router } from "express";
import { books, sell } from "./service.js";

export const counter = Router();

counter.get("/books", async (req, res) => {
  res.json(await books());
});

counter.post("/sales", async (req, res) => {
  res.status(201).json(await sell(req.body?.lines));
});

// What `sell` throws becomes an answer here.
