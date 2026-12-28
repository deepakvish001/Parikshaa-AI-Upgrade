import { db } from "./db.js";

const kinds = [
  "Folder display 6.5 inch", "Folder display 6.7 inch", "Battery 5000 mAh", "Battery 4500 mAh", "Charging port Type-C", "Back cover", "Camera glass", "Loudspeaker",
  "Ear speaker", "Fingerprint sensor", "Power button", "Volume flex", "SIM tray", "Tempered glass", "Vibration motor", "Microphone", "Middle frame", "Antenna cable",
];
const colours = ["(black)", "(blue)", "(white)", "(green)", "(gold)"];
const models = ["Redmi", "Vivo", "Oppo", "Realme", "Samsung", "Moto", "Nokia", "Poco"].flatMap((brand) => ["Note 13", "Note 13 Pro", "A18", "C67", "Y28"].map((name) => brand + " " + name));

/** Always the same 900 parts. */
export const parts = Array.from({ length: 900 }, (_, i) => ({
  _id: "P-" + String(i + 1).padStart(4, "0"),
  name: kinds[i % 18] + " " + colours[(i * 3 + Math.floor(i / 18)) % 5],
  fits: [...new Set(Array.from({ length: 1 + (i % 4) }, (_, k) => models[(i * 7 + k * k * 3) % 40]))],
  price: 90 + ((i * 37) % 60) * 20,
}));

/** Puts them into an empty collection. */
export async function fill() {
  if ((await db.collection("parts").countDocuments()) === 0) await db.collection("parts").insertMany(parts);
}
