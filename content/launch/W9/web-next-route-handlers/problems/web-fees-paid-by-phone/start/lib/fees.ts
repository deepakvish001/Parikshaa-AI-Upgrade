export interface Fee {
  /** The payment service's number for this message. */
  id: string;
  member: string;
  rupees: number;
}

// Kept on globalThis: the page and the route are built apart, and each would have a list of its own.
const shared = globalThis as typeof globalThis & { fees?: Fee[] };
const fees: Fee[] = (shared.fees ??= []);

export const paidFees = (): Fee[] => [...fees];
export const isNoted = (id: string): boolean => fees.some((fee) => fee.id === id);
export const notePaid = (fee: Fee): void => void fees.push(fee);
