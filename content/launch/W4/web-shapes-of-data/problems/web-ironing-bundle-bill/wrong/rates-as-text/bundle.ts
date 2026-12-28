/** One line of a bundle: how many of a kind, and the rate for one in rupees. */
export type Piece = {
  readonly name: string;
  readonly count: number;
  readonly rate: number;
};

/** Back by evening: 3 rupees more for each piece. */
export function express(pieces: readonly Piece[]): Piece[] {
  return pieces.map((piece) => ({ ...piece, rate: piece.rate + 3 }));
}

/** The highest rate first. */
export function dearestFirst(pieces: readonly Piece[]): Piece[] {
  return [...pieces].sort((a, b) => String(b.rate).localeCompare(String(a.rate)));
}

/** What the customer pays. */
export function total(pieces: readonly Piece[]): number {
  let sum = 0;
  for (const piece of pieces) {
    sum += piece.count * piece.rate;
  }
  return sum;
}
