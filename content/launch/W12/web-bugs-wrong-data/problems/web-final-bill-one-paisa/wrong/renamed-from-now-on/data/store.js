import { db } from "./db.js";

const bookings = db.collection("bookings");
const menu = db.collection("menu");

export function allBookings() {
  return bookings.find().sort({ date: 1, no: 1 }).toArray();
}

export function findBooking(no) {
  return bookings.findOne({ no });
}

export function addExtra(no, extra) {
  return bookings.findOneAndUpdate({ no }, { $push: { extras: extra } }, { returnDocument: "after" });
}

export function allDishes() {
  return menu.find().sort({ name: 1 }).toArray();
}

export async function menuNames() {
  return new Map((await allDishes()).map(({ _id, name }) => [_id, name]));
}

export async function renameDish(id, name) {
  await bookings.updateMany(
    { "dishes.dish": id },
    { $set: { "dishes.$[line].name": name } },
    { arrayFilters: [{ "line.dish": id }] },
  );
  return menu.findOneAndUpdate({ _id: id }, { $set: { name } }, { returnDocument: "after" });
}
