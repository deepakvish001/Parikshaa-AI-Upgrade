import { Router } from "express";
import { addOffer, bookById, offerById, offersOf, removeOffer } from "./store.js";

export const offers = Router();

// The offers of one book: list, new, one, take back.
