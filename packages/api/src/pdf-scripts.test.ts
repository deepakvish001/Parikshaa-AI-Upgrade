import { describe, expect, it } from "vitest";
import { extractText, getDocumentProxy } from "unpdf";
import { offerLetter, unprintableIn } from "./hire-letter.js";
import { Page, pdf } from "./pdf.js";
import { scripts } from "./pdf-scripts.js";

/** India's scripts in a PDF (pdf-scripts.ts), and the offer letter that uses them: real names, letters joined, nothing as "?". */

const NAMES: Record<string, readonly string[]> = {
  devanagari: ["क्षितिज श्रीवास्तव", "आशा वर्मा", "ज्ञानेश्वर कुलकर्णी", "हृषीकेश द्विवेदी", "स्मृति मिश्रा", "अर्जुन सिंह", "कृष्णा राठौड़", "विट्ठल ब्रह्मभट्ट"],
  bengali: ["অনির্বাণ চট্টোপাধ্যায়", "শর্মিষ্ঠা দাস"],
  gurmukhi: ["ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ"],
  gujarati: ["ક્ષમા ત્રિવેદી"],
  oriya: ["ଶ୍ରୀକାନ୍ତ ମହାପାତ୍ର"],
  tamil: ["ஸ்ரீதர் கிருஷ்ணமூர்த்தி", "தமிழ்ச்செல்வி"],
  telugu: ["శ్రీనివాస్ వెంకటేశ్వర్లు"],
  kannada: ["ಶ್ರೀಕೃಷ್ಣ ಹೆಗ್ಡೆ"],
  malayalam: ["ശ്രീജിത്ത് കൃഷ്ണൻ"],
};
const all = Object.values(NAMES).flat();
const textOf = async (file: Uint8Array) => (await extractText(await getDocumentProxy(new Uint8Array(file)), { mergePages: true })).text;
/** Without the spaces, which a reader guesses from the gaps. */
const tight = (text: string) => text.normalize("NFC").replace(/\s+/g, "");
const raw = (file: Uint8Array) => Buffer.from(file).toString("latin1");

const letter = (over: Partial<Parameters<typeof offerLetter>[0]> = {}, offer: object = {}) =>
  offerLetter({
    company: "Acme Fintech",
    candidate: "Asha Rao",
    ref: "A7K2",
    offer: { id: "o1", status: "sent", title: "Backend engineer", ctcLpa: 18, fixedLpa: null, variableLpa: null, joiningDate: null, location: "Pune", expiresOn: "2027-01-10", note: "", createdAt: "2026-12-29T06:00:00Z", respondedAt: null, ...offer } as never,
    ...over,
  });

describe("letters that join", () => {
  it("draws a conjunct as one shape, and a vowel written after its consonant before it", async () => {
    const print = await scripts();
    const shapes = (text: string) => print.letters(text).flatMap((l) => l.parts);
    // Four characters, one shape; without joining these would be three or four.
    for (const conjunct of ["क्ष", "ज्ञ", "श्र", "द्ध"]) expect(shapes(conjunct), conjunct).toHaveLength(1);
    // कि: क, written first, is drawn to the right of its vowel sign; the two are one letter.
    const [ki] = print.letters("कि");
    const ka = shapes("क")[0]!.id;
    expect(ki).toMatchObject({ says: "कि" });
    expect(ki!.parts.map((p) => p.id === ka)).toEqual([false, true]);
    expect(ki!.parts[1]!.x).toBeGreaterThan(ki!.parts[0]!.x);
    // A joiner that asks for the halant to show is heard: क्‌ष is not क्ष.
    expect(shapes("क्\u200cष").length).toBeGreaterThan(1);
  });

  it("measures a line as it draws it, and breaks a long one between words, or letters, never inside one", async () => {
    const print = await scripts();
    const text = NAMES["devanagari"]!.join(" ");
    const lines = print.wrap(text, 160, 11);
    expect(lines.length).toBeGreaterThan(2);
    expect(lines.join(" ")).toBe(text);
    for (const l of lines) expect(print.width(l, 11)).toBeLessThanOrEqual(160);
    const word = "क्षि".repeat(40);
    const parts = print.wrap(word, 100, 11);
    expect(parts.join("")).toBe(word);
    for (const p of parts) expect(p.replaceAll("क्षि", "")).toBe("");
  });

  it("has a shape for every character of real names in nine scripts", async () => {
    const print = await scripts();
    for (const name of all) expect(print.unprintable(name), name).toEqual([]);
    const page = new Page();
    all.forEach((name, i) => print.draw(page, 40, 40 + i * 20, name, { size: 12, bold: i % 2 === 0 }));
    const file = pdf([page], "Names");
    expect(tight(await textOf(file))).toBe(tight(all.join("")));
    // Only the shapes used, some 118 KB of them here: the eighteen fonts these come from are 830 KB, packed.
    expect(file.length).toBeLessThan(150_000);
  });
});

describe("the offer letter", () => {
  it("prints a Hindi name, company, title and note beside English, and can be searched for them", async () => {
    const file = await letter({ company: "श्री गणेश टेक्नोलॉजीज़ Pvt Ltd", candidate: "क्षितिज श्रीवास्तव" }, { title: "वरिष्ठ इंजीनियर", note: "आपका स्वागत है, क्षितिज। ₹50,000 joining bonus – José & Muñoz.", status: "accepted", respondedAt: "2026-12-30T06:00:00Z" });
    const text = tight(await textOf(file));
    for (const words of ["Dear क्षितिज श्रीवास्तव,", "श्री गणेश टेक्नोलॉजीज़ Pvt Ltd is pleased", "वरिष्ठ इंजीनियर", "आपका स्वागत है, क्षितिज। ₹50,000 joining bonus – José & Muñoz.", "Accepted by क्षितिज श्रीवास्तव on"]) expect(text, words).toContain(tight(words));
    expect(text).not.toContain("?");
    expect(raw(file)).toMatch(/\/Title <FEFF/);
    expect(file.length).toBeLessThan(60_000);
  });

  it("is the file it was for an offer in English, with no font of its own", async () => {
    const file = raw(await letter());
    expect(file).toContain("(Dear Asha Rao,) Tj");
    expect(file).not.toContain("/Type3");
  });

  it("says which part has letters it cannot print, and which", async () => {
    const words = { company: "Acme", candidate: "آشا", title: "工程师", location: "Pune", note: "Welcome 🎉 — see you!" };
    expect(await unprintableIn(words)).toEqual([
      { part: "candidate", characters: "آ ش ا" },
      { part: "title", characters: "工 程 师" },
      { part: "note", characters: "🎉" },
    ]);
    expect(await unprintableIn({ company: "What? Pvt Ltd", candidate: all.join(" "), title: "Zoë’s\u00a0team", location: "", note: "a\r\nb" })).toEqual([]);
  });
});
