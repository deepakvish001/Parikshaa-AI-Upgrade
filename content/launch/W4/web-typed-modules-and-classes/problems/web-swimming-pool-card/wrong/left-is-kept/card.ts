const digits = /^\d+$/;

/** The visit card of one swimmer. */
export class PoolCard {
  readonly left: number;

  constructor(
    readonly holder: string,
    private bought: number,
    private spent: number,
  ) {
    this.left = bought - spent;
  }

  /** A card from its saved line, such as `Asha Rao|10|3`, or null when the line is broken. */
  static fromText(text: string): PoolCard | null {
    const parts = text.split("|");
    const [holder, bought, spent] = parts;
    if (parts.length !== 3 || holder === "" || !digits.test(bought) || !digits.test(spent)) return null;
    const card = new PoolCard(holder, Number(bought), Number(spent));
    return card.left < 0 ? null : card;
  }

  get used(): number {
    return this.spent;
  }

  /** Takes one visit. False when none is left. */
  use(): boolean {
    if (this.spent === this.bought) return false;
    this.spent += 1;
    return true;
  }

  /** Adds visits. False for anything but a whole number from 1 up. */
  topUp(visits: number): boolean {
    if (!Number.isInteger(visits) || visits < 1) return false;
    this.bought += visits;
    return true;
  }
}
