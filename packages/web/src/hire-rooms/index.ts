import type { CheckRoom, Rooms } from "../hire/rooms.ts";
import { lazy } from "../lazy-chunk.ts";

/**
 * The rooms an application opens (H9b, lane L4). How to add one: `../hire/rooms.ts`. Each `Screen` is `lazy()`
 * (../lazy-chunk.ts), so that the applications' pages carry none of them.
 */
const Offer = lazy(() => import("./OfferPage.tsx"));

export const ROOMS: Rooms = {
  test: { title: "Online test", frame: "bare", Screen: lazy(() => import("./TestDoor.tsx")) },
  "ai-interview": { title: "AI interview", frame: "bare", Screen: lazy(() => import("./AiRoom.tsx")) },
  time: { title: "Interview", frame: "page", Screen: lazy(() => import("./InterviewTime.tsx")) },
  interview: { title: "Interview", frame: "bare", Screen: lazy(() => import("./LiveRoom.tsx")) },
  offer: { title: "Your offer", frame: "page", Screen: Offer },
  // Once accepted, the offer's page is the page of joining.
  joining: { title: "Offer and joining", frame: "page", Screen: Offer },
};

/** `/my/check`: the applications' page links to it. */
export const CHECK: CheckRoom | null = { title: "Check my computer", frame: "bare", Screen: lazy(() => import("./CheckRoom.tsx")) };
