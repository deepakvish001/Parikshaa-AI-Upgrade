export interface Stall {
  name: string;
  /** The picture's file, and what is to be seen on it. */
  picture: string;
  pictureText: string;
  /** Where the stall is: the address of a place further down the page. */
  place: string;
  /** Seats still free. */
  left: number;
}

export const days: Record<string, Stall[]> = {
  saturday: [
    { name: "Clay lamps", picture: "lamp.svg", pictureText: "A lit clay lamp", place: "#place-1", left: 5 },
    { name: "Block printing", picture: "print.svg", pictureText: "Cloth with a printed border", place: "#place-3", left: 0 },
    { name: "Kite making", picture: "kite.svg", pictureText: "A red kite with a long tail", place: "#place-2", left: 2 },
  ],
  sunday: [
    { name: "<Code> & Play", picture: "code.svg", pictureText: "A laptop with a small game on it", place: "#place-2", left: 1 },
    { name: "Rangoli", picture: "rangoli.svg", pictureText: "A round pattern of coloured powder", place: "#place-1", left: 12 },
    { name: "Drums & Dhol", picture: "dhol.svg", pictureText: "A dhol with two sticks", place: "#place-3", left: 0 },
  ],
};
