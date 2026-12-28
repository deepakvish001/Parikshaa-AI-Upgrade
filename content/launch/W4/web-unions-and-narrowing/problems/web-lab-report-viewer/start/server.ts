export interface Test {
  id: string;
  name: string;
}

export interface Report {
  title: string;
  /** Empty when the lab could not measure anything. */
  rows: { name: string; value: string }[];
}

export const tests: Test[] = [
  { id: "sugar", name: "Blood sugar" },
  { id: "thyroid", name: "Thyroid" },
  { id: "kidney", name: "Kidney" },
  { id: "liver", name: "Liver" },
  { id: "vitamin", name: "Vitamin D" },
];

const reports: Record<string, Report> = {
  sugar: { title: "Blood sugar", rows: [{ name: "Fasting", value: "92 mg/dL" }, { name: "After food", value: "128 mg/dL" }] },
  thyroid: { title: "Thyroid", rows: [{ name: "TSH", value: "2.1 mIU/L" }, { name: "Free T4", value: "1.2 ng/dL" }] },
  kidney: { title: "Kidney", rows: [{ name: "Creatinine", value: "0.8 mg/dL" }, { name: "Urea", value: "24 mg/dL" }] },
  vitamin: { title: "Vitamin D", rows: [] },
};

let kidneyAsked = 0;

/** Answers on their way, by the time they are due. The button "Bring the answers" brings them all now, the earliest first. */
const onTheWay = new Map<() => void, number>();

function showWaiting(): void {
  document.querySelector("#waiting")!.textContent = String(onTheWay.size);
}

function after(ms: number, answer: () => void): void {
  const arrive = () => {
    clearTimeout(timer);
    onTheWay.delete(arrive);
    answer();
    // Counted only when the page has had its turn with the answer.
    setTimeout(showWaiting, 0);
  };
  const timer = setTimeout(arrive, ms);
  onTheWay.set(arrive, performance.now() + ms);
  showWaiting();
}

function bringNext(): void {
  const [next] = [...onTheWay].sort(([, a], [, b]) => a - b);
  if (next === undefined) return;
  next[0]();
  setTimeout(bringNext, 0);
}

const now = document.querySelector("#now")!;
now.addEventListener("click", bringNext);
// A press on it does not take the focus away from where it is.
now.addEventListener("mousedown", (event) => event.preventDefault());

/**
 * Brings one report, or fails.
 * Thyroid is slow. Kidney fails the first time and is slow the second time.
 * Liver is slow and always fails. Slow means 2 seconds.
 */
export function fetchReport(id: string): Promise<Report> {
  if (id === "kidney") kidneyAsked += 1;
  const fails = id === "liver" || (id === "kidney" && kidneyAsked === 1);
  const slow = id === "thyroid" || id === "liver" || (id === "kidney" && kidneyAsked > 1);
  return new Promise((resolve, reject) => {
    after(slow ? 2000 : 150, () => {
      const report = reports[id];
      if (fails || !report) reject(new Error("The lab did not answer"));
      else resolve(report);
    });
  });
}
