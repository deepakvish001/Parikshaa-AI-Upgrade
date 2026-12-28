/** One line of a bundle: how many of a kind, and the rate for one in rupees. */
export type Piece = {
  name: string;
  count: number;
  rate: number;
};

/** Back by evening: 3 rupees more for each piece. */
export function express(pieces: Piece[]): Piece[] {
  for (const piece of pieces) {
    piece.rate = piece.rate + 3;
  }
  return pieces;
}

/** The highest rate first. */
export function dearestFirst(pieces: Piece[]): Piece[] {
  return pieces.sort((a, b) => b.rate - a.rate);
}

/** What the customer pays. */
export function total(pieces: Piece[]): number {
  let sum = 0;
  for (const piece of pieces) {
    sum += piece.count * piece.rate;
  }
  return sum;
}
