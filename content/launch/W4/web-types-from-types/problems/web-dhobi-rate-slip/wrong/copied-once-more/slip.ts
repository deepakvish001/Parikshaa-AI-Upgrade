import { rates } from "./rates";

export const services = ["wash", "iron", "wash and iron"] as const;

export type Service = (typeof services)[number];
export type Garment = "shirt" | "saree" | "bedsheet" | "sweater" | "handkerchief";

export interface Line {
  garment: Garment;
  pieces: number;
}

export interface SlipRow extends Line {
  amount: number;
}

function priceOf(garment: Garment, service: Service): number {
  const wash = rates[garment];
  const iron = Math.ceil(wash / 2);
  if (service === "wash") return wash;
  return service === "iron" ? iron : wash + iron;
}

/** One row for each line that has pieces, a free garment too, with the amount for that service. */
export function makeSlip(lines: readonly Line[], service: Service): SlipRow[] {
  return lines
    .filter((line) => line.pieces > 0)
    .map((line) => ({ ...line, amount: priceOf(line.garment, service) * line.pieces }));
}
