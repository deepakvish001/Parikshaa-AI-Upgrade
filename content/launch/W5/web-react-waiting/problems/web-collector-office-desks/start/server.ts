export interface Paper {
  id: string;
  title: string;
  person: string;
  due: string;
}
export interface DeskInfo {
  id: "land" | "licences" | "complaints";
  name: string;
}
export type District = "Devgaon" | "Rampura";
export type Outcome = "well" | "error" | "broken";

export const districts: readonly District[] = ["Devgaon", "Rampura"];
export const desks: readonly DeskInfo[] = [
  { id: "land", name: "Land records" },
  { id: "licences", name: "Licences" },
  { id: "complaints", name: "Complaints" },
];

const store: Record<District, Record<DeskInfo["id"], Paper[]>> = {
  Devgaon: {
    land: [{ id: "L-14", title: "New map for plot 14", person: "Sunita Pawar", due: "4 May" }, { id: "L-22", title: "Name change, plot 22", person: "Imran Shaikh", due: "9 May" }],
    licences: [{ id: "S-07", title: "Tea shop at the bus stand", person: "Kiran More", due: "5 May" }, { id: "S-11", title: "Repair shop, Mill Road", person: "Joseph D'Souza", due: "12 May" }],
    complaints: [{ id: "C-31", title: "Broken street light", person: "Lata Jadhav", due: "3 May" }, { id: "C-35", title: "Blocked drain, Ward 2", person: "Harpreet Gill", due: "6 May" }],
  },
  Rampura: {
    land: [{ id: "L-51", title: "Well on the border of plot 51", person: "Meena Bhil", due: "7 May" }],
    licences: [{ id: "S-40", title: "Weekly market stalls", person: "Arif Khan", due: "8 May" }],
    complaints: [{ id: "C-62", title: "School road under water", person: "Nandini Rao", due: "2 May" }],
  },
};

/** Asks one desk for its papers. The promise can fail, and an answer can hold a broken paper. */
export function askDesk(desk: DeskInfo["id"], district: District): Promise<Paper[]> {
  const answer = new Promise<Paper[]>((resolve, reject) => {
    held.push({
      desk,
      answer: () => {
        const text = JSON.stringify(store[district][desk]);
        if (outcomes[desk] === "error") reject(new Error("The desk did not answer"));
        // What comes over a wire has no types: here the last paper has no date.
        else resolve(JSON.parse(outcomes[desk] === "broken" ? text.replace(/,"due":"[^"]*"\}\]$/, "}]") : text));
      },
    });
    tell();
  });
  answer.catch(() => {}); // an answer that nobody waits for any more is no error
  return answer;
}

// From here on: the practice line. It holds the answers, and you say how they go.
const held: { desk: DeskInfo["id"]; answer: () => void }[] = [];
const outcomes: Record<DeskInfo["id"], Outcome> = { land: "well", licences: "error", complaints: "well" };
let waiting = "Waiting: nobody";
const listeners = new Set<() => void>();

function tell() {
  setTimeout(() => {
    const names = desks.filter((desk) => held.some((one) => one.desk === desk.id)).map((desk) => desk.name);
    waiting = `Waiting: ${names.join(", ") || "nobody"}`;
    listeners.forEach((listener) => listener());
  }, 50);
}

export const practiceLine = {
  outcomes: outcomes as Readonly<typeof outcomes>,
  setOutcome(desk: DeskInfo["id"], outcome: Outcome) {
    outcomes[desk] = outcome;
  },
  letThrough() {
    held.splice(0).forEach((one) => one.answer());
    tell();
  },
  waiting: () => waiting,
  watch(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
