/** The files exactly as the counter machine sent them. */
const texts: Record<string, string> = {
  monday: `[
  {"id": 11, "name": "Asha Patil", "litres": 1.5, "note": "ring twice"},
  {"id": 12, "name": "Imran Khan", "litres": 1, "note": "leave at the gate"},
  {"id": 14, "name": "Meena Joshi", "litres": 2.5, "note": "two bags"}
]`,
  tuesday: `[
  {"id": 11, "name": "Asha Patil", "litres": 1.5, "note": "ring twice"},
  null,
  {"id": 12, "name": "Imran Khan", "litres": "2", "note": "leave at the gate"},
  {"id": 14, "name": "Meena Joshi", "litres": 1, "note": "two bags"}
]`,
  wednesday: `{"houses": [
  {"id": 11, "name": "Asha Patil", "litres": 1.5, "note": "ring twice"}
]}`,
  thursday: `[
  {"id": 0, "name": "Tea stall at the gate", "litres": 6, "note": ""},
  {"id": 11, "name": "Asha Patil", "litres": 0, "note": "away till Friday"},
  {"id": 12, "name": "Imran Khan", "litres": 1, "note": ""}
]`,
  friday: `[
  [11, "Asha Patil", 1.5, "ring twice"],
  {"id": "12", "name": "Imran Khan", "litres": 1, "note": ""},
  {"id": 13, "name": null, "litres": 1, "note": ""},
  {"id": 14, "name": "Meena Joshi", "litres": 1e999, "note": "two bags"},
  {"id": 15, "name": "Kabir Roy", "litres": -1, "note": ""},
  {"id": 16, "name": "Tara Bose", "litres": 0.5},
  "Joseph Lobo",
  {"id": 18, "name": "Farida Shaikh", "litres": 20, "note": "for the wedding"}
]`,
  saturday: "[]",
  sunday: "null",
};

/** The text of a day's file. */
export function textOf(day: string): string {
  return texts[day] ?? "null";
}

/** What a day's file holds. It came from outside, so nobody can promise its shape. */
export function openFile(day: string): unknown {
  return JSON.parse(textOf(day));
}
