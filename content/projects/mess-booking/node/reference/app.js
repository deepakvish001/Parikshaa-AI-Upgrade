// This file is yours, and so are the files you add. server.js calls handle() for every request.
import { addMeal, book, cancel, forCook, mealOf } from "./meals.js";

const STATUS = { no_such_meal: 404, no_such_student: 404, no_such_booking: 404, bad_guests: 400, already_booked: 409, meal_exists: 409, too_late: 410 };

const ROUTES = [
  ["POST", /^\/meals$/, 201, (_, body) => addMeal(body)],
  ["GET", /^\/meals\/([\w-]+)$/, 200, ([meal]) => mealOf(meal)],
  ["GET", /^\/meals\/([\w-]+)\/cook$/, 200, ([meal]) => forCook(meal)],
  ["POST", /^\/meals\/([\w-]+)\/bookings$/, 201, ([meal], { student, guests }) => book(meal, student, guests ?? 0)],
  ["DELETE", /^\/meals\/([\w-]+)\/bookings\/(\w+)$/, 200, ([meal, student]) => cancel(meal, student)],
];

/** `path` is like "/meals/tue-lunch", `body` is the JSON that came, or {}. */
export async function handle({ method, path, body }) {
  for (const [verb, pattern, right, work] of ROUTES) {
    const found = verb === method && pattern.exec(path);
    if (!found) continue;
    const out = await work(found.slice(1), body);
    return { status: out.error === undefined ? right : STATUS[out.error], body: out };
  }
  return { status: 404, body: { error: "no_such_page" } };
}
