import type { CheckRoom, Rooms } from "../hire/rooms.ts";

/**
 * The rooms an application opens (H9b, lane L4). How to add one: `../hire/rooms.ts`. Each `Screen` is `lazy()`
 * (../lazy-chunk.ts), so that the applications' pages carry none of them.
 */
export const ROOMS: Rooms = {};

/** `/my/check`: null until it is built, and then the applications' page links to it. */
export const CHECK: CheckRoom | null = null as CheckRoom | null;
