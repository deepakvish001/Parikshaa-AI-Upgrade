/// <reference types="node" />
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageCode } from "./PageCode.tsx";

/** The candidate's own code across the contest's page (PageCode.tsx): there for a photo, and in nobody's way. */

const css = (name: string) => readFileSync(join(process.cwd(), name), "utf8");
const CSS = css("src/contest/contest-workspace.css");
const LOOK = css("../brand/src/look.css");

type Rgb = readonly [number, number, number];
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as unknown as Rgb;
const over = (c: Rgb, ink: Rgb, a: number) => c.map((v, i) => v * (1 - a) + ink[i]! * a) as unknown as Rgb;
const light = (c: Rgb) => c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
const contrast = (a: Rgb, b: Rgb) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

describe("the page's code", () => {
  it("is nothing at all for a contest without one", () => {
    const { container } = render(<PageCode mark={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("covers the page with the code in two groups, out of a screen reader's way and of every click", () => {
    render(<PageCode mark="K7MQX4" />);
    const marks = document.querySelector(".ct-code-marks")!;
    expect(marks).toHaveAttribute("aria-hidden", "true");
    expect(marks.children.length).toBeGreaterThan(100);
    expect(new Set([...marks.children].map((c) => c.textContent))).toEqual(new Set(["K7M-QX4"]));
    expect(CSS).toMatch(/\.ct-code-marks \{[^}]*pointer-events: none;[^}]*user-select: none;/);
    // For more contrast or one's own colours, once and plainly.
    expect(screen.getByText("Page code K7M-QX4")).toBeInTheDocument();
    expect(CSS).toMatch(/prefers-contrast: more\), \(forced-colors: active\) \{\s*\.ct-code-marks \{\s*display: none;/);
  });

  it("leaves every text its contrast, in both themes, and can still be made out", () => {
    const opacity = Number(/\.ct-code-marks \{[^}]*opacity: ([\d.]+);/.exec(CSS)![1]);
    const values = (text: string, name: string) => [...text.matchAll(new RegExp(`--${name}: (#[0-9a-f]{6});`, "g"))].map((m) => rgb(m[1]!));
    const [inkLight, inkDark] = values(LOOK, "text");
    const themes = [
      { ink: inkLight!, text: ["text", "text-secondary", "text-muted"].map((n) => values(LOOK, n)[0]!), under: ["bg", "surface", "surface-2"].map((n) => values(LOOK, n)[0]!) },
      { ink: inkDark!, text: ["text", "text-secondary", "text-muted"].map((n) => values(LOOK, n)[1]!), under: ["bg", "surface", "surface-2"].map((n) => values(LOOK, n)[1]!) },
    ];
    for (const { ink, text, under } of themes) {
      for (const ground of under) {
        const marked = over(ground, ink, opacity);
        for (const t of text) expect(contrast(over(t, ink, opacity), marked)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(marked, ground)).toBeGreaterThan(1.1);
      }
    }
  });
});
