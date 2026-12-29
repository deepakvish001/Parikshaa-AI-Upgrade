import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Drawing } from "@parikshaa/brand/drawing";
import DrawingPad from "./DrawingPad.tsx";
import { axeProblems } from "./testing.tsx";

let now: Drawing | null;
function Pad({ from = null }: { readonly from?: Drawing | null }) {
  const [drawing, setDrawing] = useState<Drawing | null>(from);
  now = drawing;
  return <DrawingPad drawing={drawing} disabled={false} onDrawing={setDrawing} />;
}
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const two: Drawing = { boxes: [{ x: 40, y: 50, text: "Phone" }, { x: 400, y: 50, text: "API" }], arrows: [], lines: [] };
const box = (name: string) => screen.getByRole("button", { name });

describe("the drawing", () => {
  it("is made from the keyboard: boxes, their words, an arrow, moving and removing", async () => {
    render(<Pad />);
    press("Add a box");
    fireEvent.change(screen.getByRole("textbox", { name: "Words in the box" }), { target: { value: "Phone" } });
    press("Add a box");
    fireEvent.change(screen.getByRole("textbox", { name: "Words in the box" }), { target: { value: "API" } });
    expect(now!.boxes.map((b) => b.text)).toEqual(["Phone", "API"]);
    expect(now!.boxes[0]!.x).not.toBe(now!.boxes[1]!.x);
    press("Arrow");
    fireEvent.keyDown(box("Phone"), { key: "Enter" });
    fireEvent.keyDown(box("API"), { key: "Enter" });
    expect(now!.arrows).toEqual([{ from: 0, to: 1 }]);
    expect(screen.getByRole("status")).toHaveTextContent("Arrow from Phone to API");
    press("Move");
    const { x } = now!.boxes[1]!;
    fireEvent.keyDown(box("API"), { key: "ArrowRight" });
    expect(now!.boxes[1]!.x).toBe(x + 10);
    expect(await axeProblems()).toEqual([]);
    // The arrow goes with the box it left.
    fireEvent.keyDown(box("Phone"), { key: "Delete" });
    expect(now).toEqual({ boxes: [expect.objectContaining({ text: "API" })], arrows: [], lines: [] });
    press("Undo");
    expect(now!.arrows).toHaveLength(1);
  });

  it("draws by hand, drags a box within the page, and clears", () => {
    render(<Pad from={two} />);
    const page = screen.getByRole("group", { name: "Your drawing" });
    fireEvent.pointerDown(box("API"), { clientX: 410, clientY: 60 });
    fireEvent.pointerMove(page, { clientX: 5_000, clientY: 160 });
    fireEvent.pointerUp(page);
    expect(now!.boxes[1]).toEqual({ x: 650, y: 150, text: "API" });
    press("Pen");
    fireEvent.pointerDown(page, { clientX: 10, clientY: 10 });
    fireEvent.pointerMove(page, { clientX: 30, clientY: 40 });
    fireEvent.pointerUp(page);
    expect(now!.lines).toEqual([[10, 10, 30, 40]]);
    press("Clear");
    expect(now).toBeNull();
    press("Undo");
    expect(now!.lines).toHaveLength(1);
  });
});
