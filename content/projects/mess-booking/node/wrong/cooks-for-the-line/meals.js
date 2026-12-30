// The meals and their lines. One table holds the line of a meal, in the order people came. Who has a seat is never
// written down: it follows from the line, so a cancelled booking moves the others up without another write.
import { now } from "./clock.js";
import { db } from "./db.js";
import { register } from "./register.js";

db.run("CREATE TABLE IF NOT EXISTS meals (id TEXT PRIMARY KEY, seats INTEGER NOT NULL, cutoff TEXT NOT NULL)");
db.run(`CREATE TABLE IF NOT EXISTS bookings (
  n INTEGER PRIMARY KEY AUTOINCREMENT, meal TEXT NOT NULL REFERENCES meals, student TEXT NOT NULL, guests INTEGER NOT NULL, diet TEXT NOT NULL,
  UNIQUE (meal, student))`);

const find = (id) => db.all("SELECT id, seats, cutoff FROM meals WHERE id = ?", id)[0];
const isOver = (meal) => now() >= Date.parse(meal.cutoff);
const people = (list) => list.reduce((n, b) => n + 1 + b.guests, 0);
const named = (list) => list.map(({ student, guests }) => ({ student, guests }));

// Seats go down the line until somebody does not fit. From there on everybody waits, however small their party.
function lineOf(meal) {
  const all = db.all("SELECT student, guests, diet FROM bookings WHERE meal = ? ORDER BY n", meal.id);
  const end = all.findIndex((_, i) => people(all.slice(0, i + 1)) > meal.seats);
  const booked = end === -1 ? all : all.slice(0, end);
  return { booked, waiting: all.slice(booked.length) };
}

export function addMeal({ id, seats, cutoff }) {
  const added = db.run("INSERT OR IGNORE INTO meals (id, seats, cutoff) VALUES (?, ?, ?)", id, seats, cutoff);
  return added === 1 ? { id, seats, cutoff } : { error: "meal_exists" };
}

export function mealOf(id) {
  const meal = find(id);
  if (meal === undefined) return { error: "no_such_meal" };
  const { booked, waiting } = lineOf(meal);
  return { ...meal, free: meal.seats - people(booked), booked: named(booked), waiting: named(waiting) };
}

export function forCook(id) {
  const meal = find(id);
  if (meal === undefined) return { error: "no_such_meal" };
  const { booked: seated, waiting } = lineOf(meal);
  const booked = [...seated, ...waiting];
  const plates = (diet) => people(booked.filter((b) => b.diet === diet));
  return { plates: people(booked), veg: plates("veg"), egg: plates("egg"), jain: plates("jain") };
}

export async function book(id, student, guests) {
  const meal = find(id);
  if (meal === undefined) return { error: "no_such_meal" };
  const diet = await register.dietOf(student);
  if (diet === null) return { error: "no_such_student" };
  if (![0, 1, 2].includes(guests) || 1 + guests > meal.seats) return { error: "bad_guests" };
  if (isOver(meal)) return { error: "too_late" };
  // The table takes a student once for a meal, so writing is the look.
  const added = db.run("INSERT OR IGNORE INTO bookings (meal, student, guests, diet) VALUES (?, ?, ?, ?)", id, student, guests, diet);
  if (added === 0) return { error: "already_booked" };
  const place = lineOf(meal).waiting.findIndex((b) => b.student === student) + 1;
  return { student, guests, state: place === 0 ? "booked" : "waiting", place };
}

export function cancel(id, student) {
  const meal = find(id);
  if (meal === undefined) return { error: "no_such_meal" };
  if (isOver(meal)) return { error: "too_late" };
  const before = lineOf(meal).waiting.map((b) => b.student);
  if (db.run("DELETE FROM bookings WHERE meal = ? AND student = ?", id, student) === 0) return { error: "no_such_booking" };
  const after = lineOf(meal).booked.map((b) => b.student);
  return { moved: before.filter((s) => after.includes(s)) };
}
