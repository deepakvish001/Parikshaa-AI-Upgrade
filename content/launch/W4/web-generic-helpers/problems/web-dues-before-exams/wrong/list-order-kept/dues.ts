interface Due {
  due: string;
  amount: number;
  paid: number;
}

const left = (item: Due): number => Math.max(0, item.amount - item.paid);

/** The items that are past their day and not fully paid. */
export function late<T extends Due>(items: readonly T[], today: string): T[] {
  return items.filter((item) => item.due < today && left(item) > 0);
}

/** What is still to be paid for all the items together. */
export function leftToPay(items: readonly Due[]): number {
  return items.reduce((sum, item) => sum + left(item), 0);
}
