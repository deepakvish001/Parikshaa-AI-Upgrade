// What the shop does. The choice on the page is filled from this list.
export const services = ["wash", "wash and iron"];

// These two were typed by hand last winter. The shop has changed since then.
export type Service = "wash" | "wash and iron";
export type Garment = "shirt" | "saree" | "bedsheet";

export interface Line {
  garment: Garment;
  pieces: number;
}

export interface SlipRow extends Line {
  amount: number;
}

function washRate(garment: Garment): number {
  switch (garment) {
    case "shirt": return 15;
    case "saree": return 60;
    case "bedsheet": return 30;
  }
}

export function makeSlip(lines: readonly Line[], service: Service): SlipRow[] {
  return lines.map((line) => ({ ...line, amount: washRate(line.garment) * line.pieces }));
}
