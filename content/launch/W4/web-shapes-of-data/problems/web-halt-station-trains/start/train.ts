/** One train on the board. The ? says: this field may be left out. */
export type Train = {
  name: string;
  leaves: string;
  platform: number;
  /** Minutes behind time. A train that is on time has no such field. */
  late?: number;
};
