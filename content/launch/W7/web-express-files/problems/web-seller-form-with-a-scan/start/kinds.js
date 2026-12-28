/** The kind of a scan by its first bytes: `{type, ending}`, or undefined when it is no scan. */
export function kindOf(bytes) {
  const start = Buffer.from(bytes).toString("latin1", 0, 6);
  if (start.startsWith("%PDF-")) return { type: "application/pdf", ending: "pdf" };
  if (start === "GIF87a" || start === "GIF89a") return { type: "image/gif", ending: "gif" };
}
