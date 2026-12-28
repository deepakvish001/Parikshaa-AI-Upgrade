// The stops of the village buses, with their codes.
const stops = [
  { code: "SNG", name: "Sonagaon" },
  { code: "DHR", name: "Dharampur" },
  { code: "RPK", name: "Rampur Kalan" },
  { code: "PPG", name: "Pipalgaon" },
  { code: "SVR", name: "Shivrampur" },
  { code: "BRG", name: "Bargad Chowk" },
  { code: "NRP", name: "Naya Rampur" },
  { code: "KML", name: "Kamalpur" },
  { code: "MDH", name: "Madhopur" },
  { code: "TLB", name: "Talab Mod" },
  { code: "BLG", name: "Belgaon" },
  { code: "PLP", name: "Phoolpur" },
  { code: "GNJ", name: "Ganj Bazaar" },
];

/**
 * The stops for a typed text, 6 at most. First come those whose code, or a word of whose name, begins with the text;
 * then those that only hold it somewhere in the name.
 */
function findStops(text) {
  const wanted = text.trim().toLowerCase();
  if (wanted === "") return [];
  const begins = ({ code, name }) => [code, ...name.split(" ")].some((word) => word.toLowerCase().startsWith(wanted));
  const holds = (stop) => !begins(stop) && stop.name.toLowerCase().includes(wanted);
  return [...stops.filter(begins), ...stops.filter(holds)].slice(0, 6);
}
