import { describe, expect, it } from "vitest";
import { RESERVED_USERNAMES, usernameChosenOk, usernameOf, usernameReserved } from "./usernames.js";

describe("usernames", () => {
  it("are one name in any capitals, and nothing else is a name", () => {
    expect(["Asha-R", " asha_r ", "a1b"].map(usernameOf)).toEqual(["asha-r", "asha_r", "a1b"]);
    for (const no of ["", "ab", "-asha", "_asha", "asha r", "asha.r", "आशा", "a".repeat(31), "asha/..", "аsha"]) expect(usernameOf(no), no).toBeNull();
    expect([usernameChosenOk("asha-r"), usernameChosenOk("asha_r"), usernameChosenOk("Asha")]).toEqual([true, false, false]);
  });

  it("leave out our own addresses, our team and our name, however it is joined", () => {
    for (const no of ["admin", "practice", "hall-of-fame", "hall_of_fame", "parikshaa", "parikshaa-team", "pari-kshaa", "the_parikshaa"]) expect(usernameReserved(no), no).toBe(true);
    for (const yes of ["asha", "adminath", "practice-asha", "teamwork"]) expect(usernameReserved(yes), yes).toBe(false);
    expect(RESERVED_USERNAMES.filter((w) => usernameOf(w) !== w && w !== "me")).toEqual([]);
    expect(new Set(RESERVED_USERNAMES).size).toBe(RESERVED_USERNAMES.length);
  });
});
