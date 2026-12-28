interface Due {
  due: string;
  amount: number;
  paid: number;
}

const left = (item: Due): number => Math.max(0, item.amount - item.paid);

/** The items that are past their day and not fully paid, the oldest day first; the same day keeps the list's order. */
export function late<T extends Due>(items: readonly T[], today: string): T[] {
  return items
    .filter((item) => item.due < today && left(item) > 0)
    .sort((a, b) => a.due.localeCompare(b.due));
}

/** What is still to be paid for all the items together. */
export function leftToPay(items: readonly Due[]): number {
  return items.reduce((sum, item) => sum + item.amount - item.paid, 0);
}
