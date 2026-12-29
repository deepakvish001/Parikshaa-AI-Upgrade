import { Suspense, type ComponentType } from "react";
import { lazy } from "../lazy-chunk.ts";
import type { RoomName, RoomProps } from "./parts.tsx";

/**
 * The applicant's rooms, each in a chunk of its own, under `/my/{applicationId}/…` (docs/hire/lanes/L4.md). The portal
 * matches the address, gives what {@link RoomProps} asks for, and draws those with `shell` inside its own page; the
 * others fill the screen.
 */
export const HIRE_ROOMS: Readonly<Record<RoomName, { readonly shell: boolean; readonly Room: ComponentType<RoomProps> }>> = {
  test: { shell: false, Room: lazy(() => import("./TestDoor.tsx")) },
  "ai-interview": { shell: false, Room: lazy(() => import("./AiRoom.tsx")) },
  interview: { shell: true, Room: lazy(() => import("./InterviewTime.tsx")) },
  "interview/room": { shell: false, Room: lazy(() => import("./LiveRoom.tsx")) },
  offer: { shell: true, Room: lazy(() => import("./OfferPage.tsx")) },
};

/** The room at an address under `/my/`, or null: `/my/{applicationId}/interview/room`. */
export function roomAt(pathname: string): { readonly applicationId: string; readonly room: RoomName } | null {
  const found = /^\/my\/([^/]+)\/(.+?)\/?$/.exec(pathname);
  if (found === null || !Object.hasOwn(HIRE_ROOMS, found[2]!)) return null;
  try {
    return { applicationId: decodeURIComponent(found[1]!), room: found[2] as RoomName };
  } catch {
    return null;
  }
}

export function HireRoom({ room, ...props }: RoomProps & { readonly room: RoomName }) {
  const { Room } = HIRE_ROOMS[room];
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Room {...props} />
    </Suspense>
  );
}

export type { RoomName, RoomNav, RoomProps } from "./parts.tsx";
export { roomsClient, type RoomsClient } from "./client.ts";
