const week = [
  { name: "Monday", percent: 62, colour: "#e59500" },
  { name: "Tuesday", percent: 88, colour: "#2e8b57" },
  { name: "Wednesday", percent: 9, colour: "#c0392b" },
  { name: "Thursday", percent: 100, colour: "#1b7a43" },
  { name: "Friday", percent: 0, colour: "#c0392b" },
];

// The day on the page now. "Next day" puts the next one here.
export let today = week[0];

export function nextDay() {
  today = week[(week.indexOf(today) + 1) % week.length];
}
