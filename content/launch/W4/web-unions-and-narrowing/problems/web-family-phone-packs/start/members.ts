/** The pack that is running on a phone. */
export interface Pack {
  /** 0 on the last day. */
  daysLeft: number;
  /** Missing while the phone has not told us. 0 when all of it is used. */
  gbLeft?: number;
}

export interface Member {
  name: string;
  /** Missing when no pack is noted for this phone. */
  pack?: Pack;
}

export const families: Record<string, Member[]> = {
  verma: [
    { name: "Asha", pack: { daysLeft: 12, gbLeft: 1.5 } },
    { name: "Dadaji", pack: { daysLeft: 20 } },
    { name: "Rohit", pack: { daysLeft: 3, gbLeft: 24 } },
  ],
  thomas: [
    { name: "Leena", pack: { daysLeft: 9, gbLeft: 0 } },
    { name: "Ammachi" },
    { name: "Jacob", pack: { daysLeft: 0, gbLeft: 6 } },
  ],
};
