import type { Room } from "./room";

// Only for the compiler: nothing here runs on the page.
// If the last line is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Asked = { name: string; beds: number; attachedBath: boolean; rent: number };

export const roomShape: Holds<Same<Room, Asked>, "Room needs the four fields of the table, each with its type"> = "ok";
