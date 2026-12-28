export interface Picture {
  src: string;
  alt: string;
  title: string;
  /** A photo may lose its edges. A poster has words up to the edge. */
  kind: "photo" | "poster";
}

export const pictures: Picture[] = [
  { src: "/wall/river-ghat.svg", alt: "Broad steps going down to the river", title: "First boat of the day", kind: "photo" },
  { src: "/wall/potter.svg", alt: "A potter at the wheel in front of two shelves of pots", title: "The potter of Mill Colony", kind: "photo" },
  { src: "/wall/kabaddi-poster.svg", alt: "Poster: kabaddi final, Sunday, 5 pm, entry free", title: "Kabaddi final", kind: "poster" },
  { src: "/wall/sweets.svg", alt: "A cook at a wide pan beside a heap of jalebis", title: "Sixty kilos in one night", kind: "photo" },
  { src: "/wall/fair-banner.svg", alt: "Poster: science fair, Saturday, 10 am to 4 pm", title: "Science fair at Tekdi", kind: "poster" },
  { src: "/wall/winter-mela.svg", alt: "A big wheel and three stalls under a string of flags", title: "The mela after dark", kind: "photo" },
];
