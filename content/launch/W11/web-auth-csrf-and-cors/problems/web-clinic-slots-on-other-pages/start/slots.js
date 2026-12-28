// The free times, by day. The booking desk keeps them up to date.
const FREE = new Map([
  ["2027-01-12", [{ time: "10:20", doctor: "Dr Meera Nair" }, { time: "11:40", doctor: "Dr Imran Shaikh" }]],
  ["2027-01-13", [{ time: "17:00", doctor: "Dr Meera Nair" }]],
]);

export const slotsOn = (day) => FREE.get(day) ?? [];
