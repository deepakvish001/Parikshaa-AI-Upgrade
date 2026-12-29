import { describe, expect, it } from "vitest";
import { cardMark, PROFILE_CARD_SIZES, profileCardPng, profileCardSvg, type ProfileCardData } from "./profile-card.js";

const CARD: ProfileCardData = {
  name: "Asha Rao",
  username: "asha-r",
  headline: "Final year, NIT",
  site: "Parikshaa",
  url: "https://parikshaa.test/u/asha-r",
  numbers: [{ value: "612", what: "Pramaan Score" }, { value: "148", what: "Verified solves" }, { value: "1,203", what: "Problems solved" }, { value: "1687", what: "Contest rating" }, { value: "90", what: "Active days, one year" }],
};
const lines = (svg: string) => svg.split('<g fill="').length - 1;

describe("the profile's card", () => {
  it("is drawn at its two sizes, from shapes alone: nothing is fetched and no font is asked for", async () => {
    for (const shape of ["wide", "story"] as const) {
      const svg = profileCardSvg(shape, CARD);
      expect(svg).not.toMatch(/<text|<image|font-|href=/);
      const png = await profileCardPng(svg);
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([PROFILE_CARD_SIZES[shape].width, PROFILE_CARD_SIZES[shape].height]);
      expect(png.length).toBeLessThan(150_000);
    }
  });

  it("shows the first four numbers, and none when there is none", () => {
    // Site, name, username, headline, address; then a number and its words, four times.
    expect(lines(profileCardSvg("wide", CARD))).toBe(5 + 8);
    expect(lines(profileCardSvg("story", CARD))).toBe(5 + 8);
    expect(lines(profileCardSvg("wide", { ...CARD, numbers: [] }))).toBe(5);
  });

  it("stands the username in for a name it cannot write, and leaves out such a line, rather than spell either wrong", () => {
    const other = profileCardSvg("wide", { ...CARD, name: "आशा राव", headline: "Coder 🚀" });
    expect(lines(other)).toBe(3 + 8);
    expect(other).toBe(profileCardSvg("wide", { ...CARD, name: "Аша", headline: "" }));
    // What a name is written with here: accents joined or apart, and a straight apostrophe.
    expect(profileCardSvg("wide", { ...CARD, name: "Zoe\u0308 D'Souza" })).toBe(profileCardSvg("wide", { ...CARD, name: "Zoë D’Souza" }));
  });

  it("keeps the longest name inside the card, and says by its mark when it says something else", () => {
    const long = profileCardSvg("wide", { ...CARD, name: "W".repeat(120), headline: "<script>alert(1)</script>" });
    expect(long).not.toContain("script");
    expect(cardMark(long)).not.toBe(cardMark(profileCardSvg("wide", CARD)));
    expect(cardMark(profileCardSvg("wide", CARD))).toBe(cardMark(profileCardSvg("wide", { ...CARD })));
  });
});
