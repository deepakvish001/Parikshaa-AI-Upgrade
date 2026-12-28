export const wards = ["Ward 2", "Ward 4", "Ward 7"] as const;
export type Ward = (typeof wards)[number];

export interface Question {
  ward: Ward;
  /** true: only tankers of 10,000 litres. */
  bigOnly: boolean;
}

export interface Trip {
  id: string;
  time: string;
  street: string;
  litres: number;
}

const trips: Record<Ward, Trip[]> = {
  "Ward 2": [
    { id: "2a", time: "6:30 am", street: "Bakery Lane", litres: 5000 },
    { id: "2b", time: "8:15 am", street: "Old Well Road", litres: 5000 },
  ],
  "Ward 4": [
    { id: "4a", time: "7:00 am", street: "Temple Street", litres: 10000 },
    { id: "4b", time: "7:45 am", street: "School Road", litres: 5000 },
    { id: "4c", time: "9:30 am", street: "Old Temple Lane", litres: 5000 },
    { id: "4d", time: "5:15 pm", street: "Potters Lane", litres: 10000 },
  ],
  "Ward 7": [
    { id: "7a", time: "6:45 am", street: "Station Road", litres: 5000 },
    { id: "7b", time: "8:30 am", street: "Market Street", litres: 10000 },
    { id: "7c", time: "4:00 pm", street: "Mill Road", litres: 10000 },
  ],
};

let calls = 0;

/** Rings the tanker office. The answer comes 1 second later by the page's clock, always in the order of the questions. */
export function askOffice({ ward, bigOnly }: Question): Promise<Trip[]> {
  calls += 1;
  document.querySelector("#calls")!.textContent = `Calls to the office: ${calls}`;
  document.querySelector("#question")!.textContent = `${ward}, ${bigOnly ? "big tankers" : "all tankers"}`;
  const answer = trips[ward].filter((trip) => !bigOnly || trip.litres === 10000);
  return new Promise((done) => setTimeout(() => done(answer), 1000));
}
