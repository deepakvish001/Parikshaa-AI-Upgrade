export interface OfficeFile {
  readonly kind: "file";
  readonly id: string;
  readonly name: string;
  readonly mb: number;
}
export interface Folder {
  readonly kind: "folder";
  readonly id: string;
  readonly name: string;
  readonly inside: readonly Item[];
}
export type Item = OfficeFile | Folder;

const file = (id: string, name: string, mb: number): OfficeFile => ({ kind: "file", id, name, mb });
const folder = (id: string, name: string, ...inside: Item[]): Folder => ({ kind: "folder", id, name, inside });

/** What the pen drive holds, in MB. */
export const ROOM = 64;

/** The office computer: folders in folders. No two items have the same id, but some have the same name. */
export const office: readonly Item[] = [
  folder(
    "exams",
    "Exams",
    folder("class-10", "Class 10", file("maths-10", "maths paper.pdf", 4), file("science-10", "science paper.pdf", 6), file("hindi-10", "hindi paper.pdf", 3)),
    folder("class-8", "Class 8", file("maths-8", "maths paper.pdf", 5), file("english-8", "english paper.pdf", 3)),
    file("seating", "seating plan.xlsx", 2),
  ),
  folder(
    "annual-day",
    "Annual day",
    folder("photos", "Photos", file("stage", "stage.jpg", 7), file("dance", "dance.jpg", 8), file("prizes", "prizes.jpg", 9)),
    file("song", "welcome song.mp3", 9),
    file("play", "class 8 play.mp4", 28),
  ),
  folder("old-scans", "Old scans"),
  file("fees", "fees list.xlsx", 2),
  file("holidays", "holiday list.pdf", 1),
];
