import { createHash } from "node:crypto";
import { strFromU8, strToU8, unzipSync } from "fflate";
import { describe, expect, it } from "vitest";
import {
  archiveBytes,
  archiveName,
  candidateDir,
  codeExtension,
  codePath,
  mediaPath,
  playbackPath,
  safeId,
  safeSlug,
  textEntry,
  UniquePaths,
  withReadme,
  zipChunks,
  zipStream,
  type ArchiveFacts,
  type ZipEntry,
} from "./contest-zip.js";

/**
 * A contest's ZIP (docs/learn/CONTEST.md §5.12, §9.5 #19; lane C5a): no name a learner chose becomes a path, the
 * README says whose the copy is, and the manifest's hashes are the files'.
 */

const facts = (over: Partial<ArchiveFacts> = {}): ArchiveFacts => ({
  kind: "code",
  contest: { id: "c-1", slug: "dec-open", title: "December Open" },
  contestLine: "December Open (dec-open)",
  madeAt: "2026-12-08T10:00:00.000Z",
  madeBy: { id: "u-1", name: "Ravi Owner" },
  job: null,
  counts: { candidates: 2 },
  names: {},
  missing: [],
  ...over,
});

const unzip = async (entries: readonly ZipEntry[]): Promise<Record<string, Uint8Array>> => {
  const chunks: Uint8Array[] = [];
  for await (const chunk of zipChunks(entries)) chunks.push(chunk);
  return unzipSync(Buffer.concat(chunks));
};

const EVIL_NAMES = ["../../etc/passwd", "..\\..\\boot.ini", "CON", "nul", "\u202egnp.exe", "C:\\Windows", "/root", "   ", "राम", "a\u0000b", "Émile Zola"];

describe("a path from a name", () => {
  it("makes a slug of letters, digits and dashes, never a way out of the folder or a device name", () => {
    expect(safeSlug("Asha Rao")).toBe("asha-rao");
    expect(safeSlug("Émile Zola")).toBe("emile-zola");
    expect(safeSlug("../../etc/passwd")).toBe("etc-passwd");
    expect(safeSlug("\u202egnp.exe")).toBe("gnp-exe");
    expect(safeSlug("CON")).toBe("con-x");
    expect(safeSlug("lpt1")).toBe("lpt1-x");
    expect(safeSlug("राम")).toBe("candidate");
    expect(safeSlug("x".repeat(80))).toHaveLength(30);
    expect(safeSlug("ab-------------------------------cd")).not.toMatch(/-$/);
    for (const name of EVIL_NAMES) expect(safeSlug(name), name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("makes an id a safe segment", () => {
    expect(safeId("att_01HXYZ-abc")).toBe("att_01HXYZ-abc");
    expect(safeId("../x")).toBe("---x");
    expect(safeId("..")).toBe("x");
    expect(safeId("")).toBe("x");
    expect(safeId("aux")).toBe("aux-x");
    expect(safeId("a".repeat(100))).toHaveLength(64);
  });

  it("lays out a candidate's folder, code, playback and photos as §5.12 says", () => {
    const dir = candidateDir("att-1", "Asha Rao");
    expect(dir).toBe("candidates/att-1__asha-rao");
    expect(codePath(dir, "B", 3, "wrong_answer", "2026-12-08T08:31:05.000Z", "cpp")).toBe(
      "candidates/att-1__asha-rao/code/B/3-wrong_answer-20261208-140105.cpp",
    );
    expect(codePath(dir, "../", 0, "../../x", "nope", "brainfuck")).toBe("candidates/att-1__asha-rao/code/X/1-------x-00000000-000000.txt");
    expect(playbackPath(dir, "A")).toBe("candidates/att-1__asha-rao/playback/A.json");
    expect(mediaPath(dir, "snapshot", "2026-12-08T08:31:05.000Z", 1)).toBe("candidates/att-1__asha-rao/webcam/20261208-140105.jpg");
    expect(mediaPath(dir, "room", "x", 4)).toBe("candidates/att-1__asha-rao/room/4.jpg");
    expect(mediaPath(dir, "id", "x", 1)).toBe("candidates/att-1__asha-rao/identity/id.jpg");
    expect(codeExtension("Python")).toBe("py");
    expect(archiveName("Dec Open/../x", "code")).toBe("contest-dec-open-x-code.zip");
    expect(archiveName("dec-open", "media", 2)).toBe("contest-dec-open-media-part2.zip");
  });

  it("gives a path out once: a second photo in the same second gets -2", () => {
    const paths = new UniquePaths();
    expect(paths.take("a/b.jpg")).toBe("a/b.jpg");
    expect(paths.take("a/b.jpg")).toBe("a/b-2.jpg");
    expect(paths.take("a/b.jpg")).toBe("a/b-3.jpg");
    expect(paths.take("a.dir/readme")).toBe("a.dir/readme");
    expect(paths.take("a.dir/readme")).toBe("a.dir/readme-2");
  });
});

describe("the archive", () => {
  it("unpacks to safe paths only, whatever the learners were called", async () => {
    const entries = EVIL_NAMES.map((name, i) => textEntry(`${candidateDir(`att-${i}`, name)}/code/A/1-accepted-20261208-140105.cpp`, `// ${name}`));
    const files = await unzip(withReadme(facts({ names: Object.fromEntries(EVIL_NAMES.map((name, i) => [candidateDir(`att-${i}`, name), name])) }), entries));
    const paths = Object.keys(files);
    expect(paths).toHaveLength(EVIL_NAMES.length + 2);
    for (const path of paths) {
      expect(path).toMatch(/^[A-Za-z0-9_.\-/]+$/);
      for (const segment of path.split("/")) {
        expect(segment).not.toMatch(/^\.{1,2}$/);
        expect(segment.replace(/\..*$/, "")).not.toMatch(/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i);
      }
      expect(path.startsWith("/")).toBe(false);
    }
    // The names as written are kept, as text, in the manifest.
    const manifest = JSON.parse(strFromU8(files["manifest.json"]!)) as { names: Record<string, string> };
    expect(Object.values(manifest.names)).toContain("../../etc/passwd");
  });

  it("starts with a README saying whose the copy is, and a manifest whose hashes are the files'", async () => {
    const photo = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 0xff, 0xd9]);
    const entries: ZipEntry[] = [
      textEntry("scoreboard.csv", '\ufeff"Rank"\r\n'),
      { path: "candidates/att-1__asha/identity/selfie.jpg", data: photo, compress: false },
    ];
    const files = await unzip(withReadme(facts({ missing: ["att-9 B #2: the program is not in the record"] }), entries));
    expect(Object.keys(files)).toEqual(["README.txt", "manifest.json", "scoreboard.csv", "candidates/att-1__asha/identity/selfie.jpg"]);
    const readme = strFromU8(files["README.txt"]!);
    expect(readme.split("\r\n")[0]).toBe(
      "This copy is yours to keep safe: Parikshaa cannot erase it. When a candidate's data is erased, erase it from this copy too.",
    );
    expect(readme).toContain("att-9 B #2: the program is not in the record");
    const manifest = JSON.parse(strFromU8(files["manifest.json"]!)) as { files: { path: string; bytes: number; sha256: string }[]; kind: string };
    expect(manifest.kind).toBe("code");
    for (const file of manifest.files) {
      expect(createHash("sha256").update(files[file.path]!).digest("hex"), file.path).toBe(file.sha256);
      expect(files[file.path]!.length).toBe(file.bytes);
    }
    expect(Buffer.from(files["candidates/att-1__asha/identity/selfie.jpg"]!).equals(Buffer.from(photo))).toBe(true);
  });

  it("streams a file larger than one piece, and an empty one, intact", async () => {
    const big = new Uint8Array(700 * 1024).map((_, i) => i % 251);
    const files = await unzip([{ path: "big.bin", data: big, compress: true }, textEntry("empty.txt", "")]);
    expect(Buffer.from(files["big.bin"]!).equals(Buffer.from(big))).toBe(true);
    expect(files["empty.txt"]).toHaveLength(0);
    expect(archiveBytes([{ path: "big.bin", data: big, compress: true }])).toBe(700 * 1024);
  });

  it("is a readable stream for a reply", async () => {
    const chunks: Buffer[] = [];
    for await (const chunk of zipStream([textEntry("a.txt", "hello")])) chunks.push(Buffer.from(chunk as Uint8Array));
    expect(strFromU8(unzipSync(Buffer.concat(chunks))["a.txt"]!)).toBe("hello");
    expect(strToU8("x")).toHaveLength(1);
  });
});
