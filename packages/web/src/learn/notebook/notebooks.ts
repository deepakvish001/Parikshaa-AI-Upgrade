import type { DataFile } from "./kernel.ts";

/** A notebook of Labs: our own table, our own words and first cells (docs/learn/DATA-LABS.md §4). */
export interface Notebook {
  readonly id: string;
  readonly title: string;
  readonly line: string;
  readonly subject: string;
  readonly level: string;
  readonly data: DataFile & { readonly rows: number; readonly columns: readonly (readonly [name: string, what: string])[]; readonly note: string };
  readonly parts: readonly Part[];
}
export type Part =
  | { readonly kind: "words"; readonly title: string; readonly line: string }
  /** `first`: runs by itself when Python is up, so the table is there to read. */
  | { readonly kind: "code"; readonly id: string; readonly source: string; readonly first?: boolean };

export const NOTEBOOKS: readonly Notebook[] = [
  {
    id: "mandi",
    title: "Mandi prices",
    line: "A year of prices from seven mandis, in a table of 12,000 rows. Ask it anything.",
    subject: "pandas",
    level: "Basic",
    data: {
      name: "mandi.csv",
      path: "/labs/mandi.csv",
      rows: 12_000,
      columns: [
        ["date", "Day of sale"],
        ["mandi", "Market name"],
        ["state", "State the mandi is in"],
        ["crop", "Onion, Tomato, Potato or Garlic"],
        ["price", "Rupees for 100 kg. Some are empty"],
        ["arrivals", "Quintals that came in that day"],
      ],
      note: "Made for this lab. The mandis are real, the prices are not.",
    },
    parts: [
      { kind: "words", title: "The data", line: "One sale in each row. Look at it before you change it." },
      { kind: "code", id: "read", source: 'import pandas as pd\n\ndf = pd.read_csv("mandi.csv", parse_dates=["date"])', first: true },
      { kind: "code", id: "head", source: "df.head()", first: true },
      { kind: "code", id: "info", source: "df.info()", first: true },
      { kind: "words", title: "Two examples", line: "Run them, then change them: another crop, another question." },
      { kind: "code", id: "onion", source: 'onion = df[df["crop"] == "Onion"]\nonion.describe()' },
      { kind: "code", id: "months", source: 'months = onion.groupby(onion["date"].dt.month)["price"].mean()\nmonths.plot(title="Onion, average price in each month")' },
      { kind: "words", title: "Your turn", line: "Which crop costs the most? Which mandi is the cheapest for onions? How many prices are empty?" },
      { kind: "code", id: "own", source: "" },
    ],
  },
];
export const notebookById = (id: string): Notebook | undefined => NOTEBOOKS.find((n) => n.id === id);
