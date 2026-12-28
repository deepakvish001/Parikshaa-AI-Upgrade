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

/**
 * Brings one report, or fails.
 * Thyroid is slow. Kidney fails the first time and is slow the second time.
 * Liver is slow and always fails.
 */
export function fetchReport(id: string): Promise<Report> {
  if (id === "kidney") kidneyAsked += 1;
  const fails = id === "liver" || (id === "kidney" && kidneyAsked === 1);
  const slow = id === "thyroid" || id === "liver" || (id === "kidney" && kidneyAsked > 1);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const report = reports[id];
      if (fails || !report) reject(new Error("The lab did not answer"));
      else resolve(report);
    }, slow ? 1800 : 150);
  });
}
