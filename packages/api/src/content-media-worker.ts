import sharp from "sharp";

/**
 * The child process that decodes and re-encodes one picture (plan P13;
 * docs/learn/launch/F3-media.md §3.3 M6 with F3-A8, F3-A15). Never imported:
 * content-media-encode.ts starts it, one picture at a time, with an empty
 * environment (no database address, server secret, storage key or runner
 * token can reach it), a memory and CPU limit from `ulimit`, the file's bytes
 * on stdin, and a deadline after which it is killed.
 *
 * It answers on stdout with one JSON line, then the bytes it made:
 * `{"ok":true,"format":"png","large":{"width","height","bytes"},"small":{...}|null}`
 * followed by `large.bytes` bytes and then `small.bytes` bytes; or
 * `{"ok":false,"code":"...","message":"..."}` when the picture cannot be used.
 *
 * What it makes (pipeline 1): WebP, lossless from PNG and GIF (diagrams and
 * text stay crisp), quality 82 from JPEG and WebP; at most 1600 px on the long
 * side (never upscaled), and an 800 px copy when the picture is larger than
 * that; turned upright from its orientation tag; transparency on white; no
 * metadata at all (EXIF with GPS, XMP, ICC, comments). The same bytes in give
 * the same bytes out.
 *
 * Only erasable TypeScript here, so `node` can run this file as it is in
 * development and tests; the server runs the built `.js`.
 */

const MAX_PIXELS = 24_000_000;
const LARGE = 1600;
const SMALL = 800;
/** content-media-encode.ts MEDIA_OUT_MAX_BYTES. */
const MAX_OUT = 614_400;
const FORMATS = new Set(["png", "jpeg", "webp", "gif"]);

sharp.concurrency(1);
sharp.cache(false);

type Answer = { readonly ok: false; readonly code: string; readonly message: string };

function refuse(code: string, message: string): never {
  const answer: Answer = { ok: false, code, message };
  process.stdout.write(`${JSON.stringify(answer)}\n`, () => process.exit(0));
  // Wait for the write; exit happens in its callback.
  throw new Error("refused");
}

async function readAll(): Promise<Buffer> {
  const parts: Buffer[] = [];
  for await (const part of process.stdin) parts.push(part as Buffer);
  return Buffer.concat(parts);
}

async function main(): Promise<void> {
  const input = await readAll();
  const open = () => sharp(input, { limitInputPixels: MAX_PIXELS, failOn: "error", sequentialRead: true, animated: false });
  const meta = await sharp(input, { limitInputPixels: MAX_PIXELS, failOn: "error", animated: true })
    .metadata()
    .catch((e: unknown) => {
      const text = e instanceof Error ? e.message : String(e);
      if (/pixel limit/i.test(text)) refuse("too_many_pixels", `is larger than ${MAX_PIXELS / 1e6} megapixels`);
      return refuse("decode_failed", "could not be read as a picture: export it again as PNG or JPEG");
    });
  if (meta.format === undefined || !FORMATS.has(meta.format)) refuse("not_a_picture", "is not a PNG, JPEG, WebP or GIF picture");
  if ((meta.pages ?? 1) > 1) refuse("animated", "is animated: use a dry-run visual (step by step) or one still picture");
  const lossless = meta.format === "png" || meta.format === "gif";

  const encode = async (side: number) => {
    try {
      return await open()
        .autoOrient()
        .flatten({ background: "#ffffff" })
        .resize({ width: side, height: side, fit: "inside", withoutEnlargement: true })
        .webp(lossless ? { lossless: true, effort: 4 } : { quality: 82, effort: 4 })
        .toBuffer({ resolveWithObject: true });
    } catch {
      return refuse("decode_failed", "could not be read as a picture: it may be damaged; export it again");
    }
  };
  const large = await encode(LARGE);
  // Too big to keep (content-media-encode.ts says so in its words): said here, so megabytes never cross the pipe.
  if (large.data.length > MAX_OUT) refuse("too_big", JSON.stringify({ bytes: large.data.length, side: Math.max(large.info.width, large.info.height) }));
  const small = Math.max(large.info.width, large.info.height) > SMALL ? await encode(SMALL) : null;
  const head = {
    ok: true,
    format: meta.format,
    large: { width: large.info.width, height: large.info.height, bytes: large.data.length },
    small: small === null ? null : { width: small.info.width, height: small.info.height, bytes: small.data.length },
  };
  process.stdout.write(`${JSON.stringify(head)}\n`);
  process.stdout.write(large.data);
  if (small !== null) process.stdout.write(small.data);
}

main().catch((e: unknown) => {
  if (e instanceof Error && e.message === "refused") return;
  process.stderr.write("encode failed\n");
  process.exit(2);
});
