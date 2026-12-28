import type { OfficeFile } from "./office";

/** Puts these files on the pen drive, in this order, in place of what was there. */
export function copyToDrive(files: readonly OfficeFile[]): void {
  document.querySelector("#drive-empty")!.textContent = files.length === 0 ? "Nothing copied yet" : "";
  document.querySelector("#drive")!.replaceChildren(
    ...files.map((file) => {
      const line = document.createElement("li");
      line.textContent = file.name;
      return line;
    }),
  );
}
