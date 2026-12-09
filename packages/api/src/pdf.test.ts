import sharp from "sharp";
import { getDocumentProxy } from "unpdf";
import { describe, expect, it } from "vitest";
import { jpegInfo, monoColumns, monoWrap, Page, pdf } from "./pdf.js";

/**
 * The PDF writer's photos and code (docs/learn/CONTEST.md §5.12, lane C5a): a JPEG goes in as its own bytes, anything
 * else is a placeholder, code is set in Courier, and a document without either is the file it always was.
 */

const jpeg = async (width: number, height: number, colour = true): Promise<Uint8Array> => {
  const image = sharp({ create: { width, height, channels: 3, background: { r: 200, g: 40, b: 10 } } });
  return new Uint8Array(await (colour ? image : image.toColourspace("b-w")).jpeg({ quality: 60 }).toBuffer());
};

const textOf = async (bytes: Uint8Array): Promise<string[]> => {
  const doc = await getDocumentProxy(new Uint8Array(bytes), { stopAtErrors: false });
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const content = await (await doc.getPage(i)).getTextContent();
    pages.push(content.items.map((item) => ("str" in item ? item.str : "")).join(" "));
  }
  return pages;
};

/** Every object the cross-reference table points at starts where it says. */
function xrefHolds(bytes: Uint8Array): boolean {
  const text = Buffer.from(bytes).toString("latin1");
  const start = Number(/startxref\n(\d+)/.exec(text)![1]);
  const table = text.slice(start).split("\n");
  const count = Number(table[1]!.split(" ")[1]);
  for (let i = 1; i < count; i++) {
    const offset = Number(table[2 + i]!.slice(0, 10));
    if (!text.slice(offset).startsWith(`${i} 0 obj\n`)) return false;
  }
  return true;
}

describe("jpegInfo", () => {
  it("reads a colour and a grey JPEG's size from its frame header", async () => {
    expect(jpegInfo(await jpeg(64, 48))).toEqual({ width: 64, height: 48, components: 3 });
    expect(jpegInfo(await jpeg(10, 20, false))).toEqual({ width: 10, height: 20, components: 1 });
  });

  it("refuses what it cannot place: a PNG, a CMYK JPEG, a cut-off file, nothing", async () => {
    const png = new Uint8Array(
      await sharp({ create: { width: 4, height: 4, channels: 3, background: "#fff" } })
        .png()
        .toBuffer(),
    );
    const cmyk = new Uint8Array(
      await sharp({ create: { width: 4, height: 4, channels: 3, background: "#09f" } })
        .toColourspace("cmyk")
        .jpeg()
        .toBuffer(),
    );
    const whole = await jpeg(8, 8);
    expect(jpegInfo(png)).toBeNull();
    expect(jpegInfo(cmyk)).toBeNull();
    expect(jpegInfo(whole.slice(0, 20))).toBeNull();
    expect(jpegInfo(new Uint8Array([0xff, 0xd8]))).toBeNull();
    expect(jpegInfo(new Uint8Array())).toBeNull();
  });
});

describe("Page.image", () => {
  it("puts the JPEG's own bytes in the file once, as a DCTDecode image, and the file opens", async () => {
    const photo = await jpeg(80, 60);
    const page = new Page().text(40, 40, "Webcam at 10:04 IST");
    expect(page.image(40, 60, 160, 120, photo)).toBe(true);
    expect(page.image(220, 60, 160, 120, photo)).toBe(true);
    const second = new Page();
    second.image(40, 40, 100, 100, photo);
    const file = pdf([page, second], "Report");
    const text = Buffer.from(file).toString("latin1");
    expect(text.match(/\/Filter \/DCTDecode/g)).toHaveLength(1);
    expect(Buffer.from(file).indexOf(Buffer.from(photo))).toBeGreaterThan(0);
    expect(text).toContain("/XObject << /Im1");
    expect(xrefHolds(file)).toBe(true);
    const doc = await getDocumentProxy(new Uint8Array(file), { stopAtErrors: false });
    expect(doc.numPages).toBe(2);
    expect((await textOf(file))[0]).toContain("Webcam at 10:04 IST");
  });

  it("keeps the picture's proportions inside the box, centred", async () => {
    const page = new Page();
    page.image(100, 100, 200, 200, await jpeg(400, 100));
    // 200 wide, 50 tall, centred in the 200-point box: 75 points from its top.
    expect(page.content).toBe(`q 200 0 0 50 100 ${Math.round((841.89 - 100 - 125) * 100) / 100} cm /Im1 Do Q`);
  });

  it("draws a placeholder with words in place of anything that is not a JPEG", async () => {
    const png = new Uint8Array(
      await sharp({ create: { width: 4, height: 4, channels: 3, background: "#fff" } })
        .png()
        .toBuffer(),
    );
    const page = new Page();
    expect(page.image(40, 40, 120, 90, png, "ID photo is a PNG: see the ZIP")).toBe(false);
    const file = pdf([page], "Report");
    expect(Buffer.from(file).toString("latin1")).not.toContain("/XObject");
    expect((await textOf(file))[0]).toContain("ID photo is a PNG: see the ZIP");
  });
});

describe("code in Courier", () => {
  it("sets code in Courier, and only a document with code carries the font", async () => {
    const plain = Buffer.from(pdf([new Page().text(40, 40, "Hello")], "Plain")).toString("latin1");
    expect(plain).not.toContain("Courier");
    const code = pdf([new Page().text(40, 40, "int main() { return 0; }", { mono: true })], "Code");
    expect(Buffer.from(code).toString("latin1")).toContain("/BaseFont /Courier");
    expect(xrefHolds(code)).toBe(true);
    expect((await textOf(code))[0]).toContain("int main() { return 0; }");
  });

  it("breaks long lines at the edge, keeps blank lines, and turns tabs into two spaces", () => {
    expect(monoColumns(60, 10)).toBe(10);
    expect(monoWrap("abcdefghijKLMNO\n\n\tx = 1", 60, 10)).toEqual(["abcdefghij", "KLMNO", "", "  x = 1"]);
    expect(monoWrap("a\r\nb", 60, 10)).toEqual(["a", "b"]);
  });

  it("writes a character WinAnsi lacks as ? rather than breaking the file", async () => {
    const file = pdf([new Page().text(40, 40, "naam: राम", { mono: true })], "Code");
    expect(xrefHolds(file)).toBe(true);
    expect((await textOf(file))[0]).toContain("naam: ???");
  });
});
