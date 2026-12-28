/** The visit card of one swimmer. */
export class PoolCard {
  holder: string;
  bought: number;
  used: number;
  left: number;

  constructor(holder: string, bought: number, used: number) {
    this.holder = holder;
    this.bought = bought;
    this.used = used;
    this.left = bought;
  }

  /** A card from its saved line, such as `Asha Rao|10|3`. */
  static fromText(text: string): PoolCard | null {
    const [holder, bought, used] = text.split("|");
    return new PoolCard(holder, Number(bought), Number(used));
  }

  /** Takes one visit. */
  use(): boolean {
    this.used += 1;
    return true;
  }

  /** Adds visits to the card. */
  topUp(visits: number): boolean {
    this.bought += visits;
    return true;
  }
}
