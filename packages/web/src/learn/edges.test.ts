import { fireEvent } from "@testing-library/react";
import { expect, it } from "vitest";
import { moreEdges } from "@parikshaa/brand/edges";

it("turns the fade when a box that was too wide for a moment is too long after all", () => {
  const box = document.createElement("div");
  const size = { scrollWidth: 300, clientWidth: 200, scrollHeight: 400, clientHeight: 400 };
  for (const name of Object.keys(size) as (keyof typeof size)[]) Object.defineProperty(box, name, { get: () => size[name] });
  const stop = moreEdges(box);
  expect(box.dataset["more"]).toBe("end");
  expect(box.style.maskImage).toContain("to right");

  Object.assign(size, { scrollWidth: 200, scrollHeight: 900 });
  fireEvent.scroll(box);
  expect(box.dataset["more"]).toBe("end");
  expect(box.style.maskImage).toMatch(/^linear-gradient\((?!to right)/);

  size.scrollHeight = 400;
  fireEvent.scroll(box);
  expect(box.dataset["more"]).toBe("");
  expect(box.style.maskImage).toBe("");
  stop?.();
});
