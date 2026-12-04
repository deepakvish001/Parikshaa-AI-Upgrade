import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Figure } from "@parikshaa/brand/figure";

/**
 * A picture in learner content (plan P14, DESIGN-SYSTEM §8 "Figure"): on its
 * mat, the right rendition, lazy; one button that enlarges it in a dialog;
 * a skeleton while it loads, a box with its alt and "Try again" when it
 * fails, its alt alone when staff hid it; axe finding nothing in any of them.
 */

const PIC = {
  src: "https://media.example.org/dining-800.webp",
  srcSet: "https://media.example.org/dining-800.webp 800w, https://media.example.org/dining-1600.webp 1600w",
  width: 640,
  height: 410,
  alt: "A round table seen from above with five plates and five forks between them.",
  caption: "Everyone holds the left fork and waits for the right one.",
};

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

describe("Figure", () => {
  it("draws the picture on its mat at its own size, the renditions for the screen, loaded near the screen", () => {
    const { container } = render(<Figure {...PIC} lang="en" />);
    const img = container.querySelector(".fig-mat img")!;
    expect(Object.fromEntries(["src", "srcset", "sizes", "width", "height", "alt", "lang", "loading", "decoding"].map((a) => [a, img.getAttribute(a)]))).toEqual({
      src: PIC.src,
      srcset: PIC.srcSet,
      sizes: "(max-width: 860px) 100vw, 800px",
      width: "640",
      height: "410",
      alt: PIC.alt,
      lang: "en",
      loading: "lazy",
      decoding: "async",
    });
    expect(container.querySelector("figcaption")).toHaveTextContent(PIC.caption);
    // No srcset given, no sizes either.
    const one = render(<Figure src={PIC.src} width={10} height={10} alt="A dot in the middle of a white square." />).container.querySelector("img")!;
    expect(one.hasAttribute("sizes")).toBe(false);
  });

  it("is a skeleton of its shape while it loads, then the picture", () => {
    const { container } = render(<Figure {...PIC} />);
    const figure = container.querySelector("figure")!;
    expect(figure).toHaveAttribute("data-state", "loading");
    fireEvent.load(container.querySelector("img")!);
    expect(figure).toHaveAttribute("data-state", "ok");
  });

  it("names its button by what it does and what it shows, and enlarges it in a dialog that gives focus back", async () => {
    const user = userEvent.setup();
    render(<Figure {...PIC} lang="en-IN" />);
    // Named from its content: the page's verb, then the alt in its own language (the img's `lang`). A browser keeps the
    // space after the colon; jsdom's name reading trims it.
    const button = screen.getByRole("button", { name: (name) => [`Enlarge picture: ${PIC.alt}`, `Enlarge picture:${PIC.alt}`].includes(name) });
    await user.click(button);
    const dialog = screen.getByRole("dialog", { name: "Picture" });
    expect(dialog.querySelector("img")).toHaveAttribute("sizes", "100vw");
    expect(dialog.querySelector("img")).toHaveAttribute("lang", "en-IN");
    expect(dialog).toHaveTextContent(PIC.caption);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(button).toHaveFocus();
    await user.click(button);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows its alt and Try again when it fails, and asks the page for a fresh address", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const { container } = render(<Figure {...PIC} onRetry={onRetry} />);
    fireEvent.error(container.querySelector("img")!);
    const box = container.querySelector(".fig-fail")!;
    expect(box).toHaveTextContent("The picture did not load");
    expect(box).toHaveTextContent(PIC.alt);
    expect(container.querySelector("img")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledOnce();
    expect(container.querySelector("figure")).toHaveAttribute("data-state", "loading");
    expect(container.querySelector("img")).not.toBeNull();
  });

  it("tries the same address again where the page gives no onRetry", async () => {
    const user = userEvent.setup();
    const { container } = render(<Figure {...PIC} />);
    fireEvent.error(container.querySelector("img")!);
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(container.querySelector("img")).toHaveAttribute("src", PIC.src);
    fireEvent.load(container.querySelector("img")!);
    expect(container.querySelector("figure")).toHaveAttribute("data-state", "ok");
  });

  it("is its alt in italics, and no picture, when staff hid it", () => {
    const { container } = render(<Figure {...PIC} hidden lang="en" />);
    expect(container.innerHTML).toBe(`<p class="fig-alt" lang="en">${PIC.alt}</p>`);
  });

  it("takes the page's words in another language", () => {
    render(<Figure {...PIC} words={{ enlarge: "चित्र बड़ा करें" }} />);
    expect(screen.getByRole("button", { name: /^चित्र बड़ा करें: ?A round table/ })).toBeInTheDocument();
  });

  it("finds nothing for axe, loaded, failed, hidden or open", async () => {
    const user = userEvent.setup();
    const loaded = render(<Figure {...PIC} />);
    fireEvent.load(loaded.container.querySelector("img")!);
    expect(await violations(loaded.container)).toEqual([]);
    const failed = render(<Figure {...PIC} />);
    fireEvent.error(failed.container.querySelector("img")!);
    expect(await violations(failed.container)).toEqual([]);
    expect(await violations(render(<Figure {...PIC} hidden />).container)).toEqual([]);
    await user.click(loaded.getByRole("button", { name: /^Enlarge picture/ }));
    expect(await violations(document.body)).toEqual([]);
  });
});
