import { Router } from "express";
import { add, all, find } from "./stock.js";

export const books = Router();

// The list, one book and a new book are yours.
