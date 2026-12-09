import sharp from "sharp";
import { getDocumentProxy } from "unpdf";
import { describe, expect, it } from "vitest";
import { unzlibSync } from "fflate";
import { fit, JPEG_MAX_SIDE, jpegInfo, monoColumns, monoWrap, Page, pdf, textWidth } from "./pdf.js";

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

describe("jpegInfo's limits: a header that lies, or a picture a viewer would take minutes over", () => {
  /** A real JPEG with the size its frame header claims rewritten. */
  const claiming = async (width: number, height: number): Promise<Uint8Array> => {
    const bytes = await jpeg(64, 48);
    for (let i = 2; i + 9 < bytes.length; ) {
      const marker = bytes[i + 1]!;
      if (marker >= 0xc0 && marker <= 0xc2) {
        bytes[i + 5] = height >> 8;
        bytes[i + 6] = height & 0xff;
        bytes[i + 7] = width >> 8;
        bytes[i + 8] = width & 0xff;
        return bytes;
      }
      i += 2 + ((bytes[i + 2]! << 8) | bytes[i + 3]!);
    }
    throw new Error("no frame header");
  };

  it("refuses a frame header claiming far more pixels than the bytes hold, or a side past the limit", async () => {
    const forged = await claiming(65535, 65535);
    expect(forged.length).toBeLessThan(2_000);
    expect(jpegInfo(forged)).toBeNull();
    // 4,000 x 3,000 claimed by a few hundred bytes: no picture is that small.
    expect(jpegInfo(await claiming(4000, 3000))).toBeNull();
    // A real picture past the longest side, and one within a caller's tighter limit.
    expect(jpegInfo(await jpeg(JPEG_MAX_SIDE + 8, 16))).toBeNull();
    expect(jpegInfo(await jpeg(64, 48), 48)).toBeNull();
    expect(jpegInfo(await jpeg(64, 48), 64)).toEqual({ width: 64, height: 48, components: 3 });
  });

  it("places baseline and progressive JPEGs, and refuses 12-bit, arithmetic and lossless frames", async () => {
    const progressive = new Uint8Array(
      await sharp({ create: { width: 32, height: 24, channels: 3, background: "#4a8" } })
        .jpeg({ progressive: true })
        .toBuffer(),
    );
    expect(jpegInfo(progressive)).toEqual({ width: 32, height: 24, components: 3 });
    const frameAt = (bytes: Uint8Array): number => {
      for (let i = 2; i + 9 < bytes.length; i += 2 + ((bytes[i + 2]! << 8) | bytes[i + 3]!)) if (bytes[i + 1]! >= 0xc0 && bytes[i + 1]! <= 0xc2) return i;
      throw new Error("no frame header");
    };
    const twelveBit = await jpeg(16, 16);
    twelveBit[frameAt(twelveBit) + 4] = 12;
    expect(jpegInfo(twelveBit)).toBeNull();
    for (const marker of [0xc3, 0xc9, 0xca]) {
      const other = await jpeg(16, 16);
      other[frameAt(other) + 1] = marker;
      expect(jpegInfo(other), marker.toString(16)).toBeNull();
    }
  });

  it("draws a placeholder for the forged photo, so the file carries no image a viewer would choke on", async () => {
    const page = new Page();
    expect(page.image(40, 40, 120, 90, await claiming(65535, 65535), "Not drawn")).toBe(false);
    expect(Buffer.from(pdf([page], "Report")).toString("latin1")).not.toContain("/XObject");
  });
});

describe("fit", () => {
  /** fit as it was: a character off the end at a time, the whole text measured each time. */
  const slowFit = (text: string, width: number, size: number, bold = false): string => {
    if (textWidth(text, size, bold) <= width) return text;
    let cut = text;
    while (cut.length > 0 && textWidth(`${cut}…`, size, bold) > width) cut = cut.slice(0, -1);
    return `${cut.trimEnd()}…`;
  };

  it("cuts exactly where it always did, spaces, wide letters, emoji and all", () => {
    const texts = ["", "a", "Hello world", "WWWWWWWWWW iiiiiiiiii", "naam: राम and more", "a 😀 b 😀 c 😀 d", "trailing spaces      here", "—…“”".repeat(12)];
    let seed = 7;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 40; i++) texts.push(Array.from({ length: Math.floor(random() * 90) }, () => "aW i.😀—M ,"[Math.floor(random() * 11)]).join(""));
    for (const text of texts)
      for (const width of [-1, 0, 4, 10, 37.5, 80, 200, 1000])
        for (const bold of [false, true]) expect(fit(text, width, 8, bold), `${JSON.stringify(text)} at ${width}`).toBe(slowFit(text, width, 8, bold));
  });

  it("stays quick on a very long line, as a learner's event detail can be", () => {
    const long = "k".repeat(30) + ":" + "v".repeat(80) + "; ".repeat(400);
    const started = performance.now();
    for (let i = 0; i < 1_000; i++) fit(long.repeat(10), 300, 7.5);
    expect(performance.now() - started).toBeLessThan(2_000);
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

describe("compression and size", () => {
  it("deflates each page's drawing when asked, and the text still reads", async () => {
    const page = new Page().text(40, 40, "Event timeline (server time, IST)");
    for (let i = 0; i < 200; i++) page.text(40, 60 + (i % 60) * 12, `2026-12-08 14:0${i % 10}:00 blur page`);
    const plain = pdf([page], "Report");
    const packed = pdf([page], "Report", { compress: true });
    expect(packed.length).toBeLessThan(plain.length / 3);
    const text = Buffer.from(packed).toString("latin1");
    expect(text).toContain("/Filter /FlateDecode");
    expect(xrefHolds(packed)).toBe(true);
    expect((await textOf(packed))[0]).toContain("Event timeline (server time, IST)");
    // The stream is the page's drawing, deflated.
    const start = text.indexOf("stream\n", text.indexOf("/Filter /FlateDecode")) + "stream\n".length;
    const length = Number(/\/Length (\d+) \/Filter \/FlateDecode/.exec(text)![1]);
    expect(Buffer.from(unzlibSync(packed.subarray(start, start + length))).toString("latin1")).toBe(page.content);
    // Without asking, the file is as it always was.
    expect(Buffer.from(plain).toString("latin1")).not.toContain("FlateDecode");
  });

  it("counts a page's drawing as it grows", () => {
    const page = new Page();
    expect(page.size).toBe(0);
    page.text(40, 40, "Hello").box(0, 0, 10, 10, [0, 0, 0]);
    expect(page.size).toBe(page.content.length + 1);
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
