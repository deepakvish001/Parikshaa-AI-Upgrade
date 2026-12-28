import { Router } from "express";
import { addOffer, bookById, offerById, offersOf, removeOffer } from "./store.js";

export const offers = Router({ mergeParams: true });

// First the book, for every route below.
offers.use((req, res, next) => {
  req.book = bookById(Number(req.params.bookId));
  if (!req.book) return res.status(404).json({ error: "No such book" });
  next();
});

offers.get("/", (req, res) => {
  res.json(offersOf(req.book.id));
});

offers.post("/", (req, res) => {
  const { buyer, rupees } = req.body;
  const offer = addOffer({ bookId: req.book.id, buyer, rupees });
  res.status(201).location(`${req.baseUrl}/${offer.id}`).json(offer);
});

offers.get("/:offerId", (req, res) => {
  const offer = offersOf(req.book.id).find((one) => one.id === Number(req.params.offerId));
  if (!offer) return res.status(404).json({ error: "No such offer" });
  res.json(offer);
});

offers.delete("/:offerId", (req, res) => {
  const id = Number(req.params.offerId);
  if (!offerById(id)) return res.status(404).json({ error: "No such offer" });
  removeOffer(id);
  res.status(204).end();
});
