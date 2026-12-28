export type Day = "Friday" | "Saturday" | "Sunday";

export interface Fee {
  rupees: number;
  closes: string;
}

export const days: Day[] = ["Friday", "Saturday", "Sunday"];

const book: Record<Day, { fee: Fee; ms: number }> = {
  Friday: { fee: { rupees: 20, closes: "9:30 pm" }, ms: 120 },
  Saturday: { fee: { rupees: 35, closes: "11 pm" }, ms: 300 },
  Sunday: { fee: { rupees: 30, closes: "10 pm" }, ms: 60 },
};

let asks = 0;

/** Asks the club office for a day's fee. Each call is counted at the foot of the page. */
export function askFee({ day }: { day: Day }): Promise<Fee> {
  asks += 1;
  document.getElementById("asks")!.textContent = `Asked the club office: ${asks} ${asks === 1 ? "time" : "times"}`;
  const { fee, ms } = book[day];
  return new Promise((done) => setTimeout(() => done({ ...fee }), ms));
}
