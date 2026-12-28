// The seat offices of four buses, pretended. Read only.
// Each line is one answer: how many milliseconds it takes, and the seats that are free then.
const OFFICES = {
  Nagpur: [[14000, ["2A", "5C", "5D", "9A", "10B"]], [300, ["2A", "5C", "9A", "10B"]]],
  Surat: [[300, []]],
  Pune: [[6000, ["3A", "3B", "8C", "11D"]], [300, ["3A", "8C", "11D"]]],
  Bhopal: [[300, ["1D", "6A", "6B"]]],
};
const timesAsked = {};

// Gives a promise. It resolves to a list of free seats, like ["1D", "6A"], and never rejects.
function askSeats(bus) {
  timesAsked[bus] = (timesAsked[bus] ?? 0) + 1;
  const [ms, seats] = OFFICES[bus][Math.min(timesAsked[bus], OFFICES[bus].length) - 1];
  return new Promise((resolve) => setTimeout(resolve, ms, seats));
}
