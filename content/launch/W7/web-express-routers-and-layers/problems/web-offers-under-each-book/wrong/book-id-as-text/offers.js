import { Router } from "express";
import { addOffer, bookById, offerById, offersOf, removeOffer } from "./store.js";

export const offers = Router({ mergeParams: true });

// First the book, for every route below.
offers.use((req, res, next) => {
  req.book = bookById(Number(req.params.bookId));
  if (!req.book) return res.status(404).json({ error: "No such book" });
  next();
});

// Then the offer, wherever the address names one. It must be an offer for this book.
offers.param("offerId", (req, res, next, offerId) => {
  req.offer = offerById(Number(offerId));
  if (req.offer?.bookId !== req.book.id) return res.status(404).json({ error: "No such offer" });
  next();
});

offers.get("/", (req, res) => {
  res.json(offersOf(req.book.id));
});

offers.post("/", (req, res) => {
  const { buyer, rupees } = req.body;
  const offer = addOffer({ bookId: req.params.bookId, buyer, rupees });
  res.status(201).location(`${req.baseUrl}/${offer.id}`).json(offer);
});

offers.get("/:offerId", (req, res) => {
  res.json(req.offer);
});

offers.delete("/:offerId", (req, res) => {
  removeOffer(req.offer.id);
  res.status(204).end();
});
