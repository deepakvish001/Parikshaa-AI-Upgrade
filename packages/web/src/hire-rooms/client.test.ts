import { describe, expect, it, vi } from "vitest";
import { HireError } from "../hire/client.ts";
import { roomError, roomsOf } from "./client.ts";

/** What the rooms add to the portal's client: the server's clock, and a refusal sorted by what a candidate can do. */

const answering = (headers: Record<string, string> = {}) => ({ fetch: vi.fn(async () => new Response("{}", { headers })), stepUp: vi.fn(async () => ({ ok: true })) });

describe("the rooms' client", () => {
  it("keeps the server's clock when this device's is wrong, and this device's when they agree", async () => {
    await roomsOf(answering({ date: new Date(Date.now() + 600_000).toUTCString() })).ai("a");
    const later = roomsOf(answering({ date: new Date().toUTCString() }));
    // A client made anew with the session still knows.
    expect(Math.abs(later.now() - Date.now() - 600_000)).toBeLessThan(2_000);
    await later.ai("a");
    expect(Math.abs(later.now() - Date.now())).toBeLessThan(5);
  });

  it.each([
    [new HireError(0, "offline", "x"), "offline"],
    [new HireError(401, "unauthenticated", "x"), "signed_out"],
    [new HireError(409, "conflict", "x", ["slot_gone"]), "refused"],
    [new HireError(410, "window_closed", "x"), "refused"],
    [new HireError(429, "too_many", "x"), "server"],
    [new HireError(502, "request_failed", "x"), "server"],
    [new HireError(403, "browser_check", "x"), "server"],
    [new TypeError("x"), "server"],
  ])("sorts %s as %s", (error, kind) => expect(roomError(error).kind).toBe(kind));

  it("knows a refusal by its code or by one of its problems", () => {
    const error = roomError(new HireError(409, "conflict", "x", ["slot_gone"], { closesAt: "y" }));
    expect([error.is("slot_gone"), error.is("conflict"), error.is("closed"), error.detail["closesAt"]]).toEqual([true, true, false, "y"]);
  });
});
