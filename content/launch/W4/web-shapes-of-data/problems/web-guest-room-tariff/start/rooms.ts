import type { Room } from "./room";

/** The two sides of the guest house. Each is a list of rooms, so every room must fit the type Room. */
export const mainHouse: Room[] = [
  { name: "Neem Room", beds: 2, attachedBath: true, rent: 900 },
  { name: "Palash Room", beds: 2, attachedBath: false, rent: 650 },
  { name: "Gulmohar Room", beds: 3, attachedBath: true, rent: 1250 },
  { name: "Kadamb Room", beds: 4, attachedBath: false, rent: 1100 },
];

export const gardenSide: Room[] = [
  { name: "Mogra Room", beds: 1, attachedBath: false, rent: 400 },
  { name: "Tulsi Room", beds: 1, attachedBath: true, rent: 725 },
  { name: "Harsingar Room", beds: 3, attachedBath: false, rent: 960 },
];
