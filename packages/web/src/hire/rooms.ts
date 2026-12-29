import type { ComponentType } from "react";
import type { HireClient, MyApplication } from "./client.ts";
import type { RoomName } from "./routes.ts";

/**
 * How a room joins the candidate's pages. A room is what an application opens: the test, the AI interview, choosing a
 * time, the interview, the offer, joining. They are kept in `src/hire-rooms/index.ts` (`ROOMS`, `CHECK`), each
 * `lazy()`, and are drawn at `/my/<applicationId>/<room>` for a signed-in candidate whose application it is: signing
 * in, loading the application, a wrong address and a lost chunk are dealt with here before the room is drawn.
 *
 * To add one: give it a name in `ROOM_NAMES` (routes.ts; the six of HIRE-V2 §2 are there), and a line in `ROOMS`.
 * The applications' pages already link to it: `nextOf` (words.ts) says when.
 */
export interface RoomProps {
  /** The application as last read. `refresh` reads it again: after anything that moves it on. */
  readonly application: MyApplication;
  /** Carries the candidate's session. `call` and `fetch` are for the routes it has no method for. */
  readonly client: HireClient;
  readonly refresh: () => Promise<void>;
  /** Back to the application's page. */
  readonly leave: () => void;
  /** What follows the room's name in the address. */
  readonly rest: string;
}

export interface Room<P = RoomProps> {
  /** The page's title. */
  readonly title: string;
  /** `page`: inside the side bar and the top bar. `bare`: the whole window is the room's, as a test's is. */
  readonly frame: "page" | "bare";
  readonly Screen: ComponentType<P>;
}

export type Rooms = Partial<Readonly<Record<RoomName, Room>>>;
/** Trying the computer before the day (`/my/check`): no application, nothing saved. */
export type CheckRoom = Room<{ readonly leave: () => void }>;
