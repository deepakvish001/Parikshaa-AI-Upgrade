// The daily plan of each customer. A plan without a note has null there.
export const plans = [
  { id: 1, rotis: 4, rice: true, note: "Less oil" },
  { id: 2, rotis: 2, rice: false, note: null },
  { id: 3, rotis: 6, rice: true, note: "No coriander" },
];

// true when rotis, rice and note are all three good. Other fields are not looked at.
export function fits({ rotis, rice, note }) {
  return Number.isInteger(rotis) && rotis >= 0
    && typeof rice === "boolean"
    && (note === null || typeof note === "string");
}
