import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LearnProvider, type LearnState } from "./context.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { LearnDataProvider } from "./data.tsx";
import { fakeApi } from "./fake-api.tsx";
import { chooseTextLang, setReadingOn, TEXT_KEY, textChoice, type TextLang } from "./text-lang.ts";
import { OneLangNote, ReadingChoice, TextLangSwitch, TL } from "./TextLang.tsx";

/**
 * The reading-language switch and the one-language note (tracker row 142q, H6; F1 §3.8 + F1-A5, DESIGN-SYSTEM §8a):
 * a radio group named "Reading language" on the kit's Seg, `EN | HG` on a phone or in a pane's head, shown only for
 * an item in both languages; keyboard, names, the kept choice, the note's line only after a pick, and axe.
 */

const learn: LearnState = {
  site: "demo",
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/demo/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};
/** Inside Learn: the switch and the note read the site's settings (learn-config) themselves. */
const inLearn = (node: ReactNode) => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site="demo">{node}</LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>,
  );
};
const BOTH: readonly TextLang[] = ["en", "hi-Latn"];

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

let phone: boolean;
beforeEach(() => {
  localStorage.clear();
  fakeApi();
  phone = false;
  window.matchMedia = vi.fn((query: string) => ({ matches: phone, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  vi.unstubAllGlobals();
  chooseTextLang("en");
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

describe("the reading-language switch", () => {
  it("is a radio group named Reading language, English chosen to begin with, with its label beside it", async () => {
    const { container } = inLearn(<TextLangSwitch languages={BOTH} />);
    const group = screen.getByRole("radiogroup", { name: TL.label[0] });
    expect(within(group).getByRole("radio", { name: "English" })).toBeChecked();
    expect(within(group).getByRole("radio", { name: "Hinglish" })).not.toBeChecked();
    expect(container.querySelector(".tl-l")).toHaveTextContent(TL.label[0]);
    for (const theme of ["dark", "light"]) {
      document.documentElement.setAttribute("data-theme", theme);
      expect(await violations(container)).toEqual([]);
    }
  });

  it("picks Hinglish by click or arrow key, keeps it on the device, and keeps focus on itself", async () => {
    const user = userEvent.setup();
    inLearn(<TextLangSwitch languages={BOTH} />);
    await user.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(screen.getByRole("radio", { name: "Hinglish" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Hinglish" })).toHaveFocus();
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "English" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "English" })).toHaveFocus();
    expect(localStorage.getItem(TEXT_KEY)).toBe("en");
    // Only the chosen one is in the Tab order (WAI-ARIA radio group).
    expect(screen.getByRole("radio", { name: "Hinglish" })).toHaveAttribute("tabindex", "-1");
  });

  it("opens on the kept choice after a reload", () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    inLearn(<TextLangSwitch languages={BOTH} />);
    expect(screen.getByRole("radio", { name: "Hinglish" })).toBeChecked();
  });

  it("is EN | HG on a phone and in a pane's head, each named in full with the visible letters in the name", async () => {
    phone = true;
    const { container, unmount } = inLearn(<TextLangSwitch languages={BOTH} />);
    const en = screen.getByRole("radio", { name: "English (EN)" });
    expect(screen.getByRole("radio", { name: "Hinglish (HG)" })).toBeInTheDocument();
    expect(en.querySelector("[aria-hidden='true']")).toHaveTextContent(/^EN$/);
    expect(container.querySelector(".tl-l")).toBeNull();
    expect(screen.getByRole("radiogroup", { name: TL.label[0] })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    unmount();
    phone = false;
    inLearn(<TextLangSwitch languages={BOTH} compact />);
    expect(screen.getByRole("radio", { name: "Hinglish (HG)" })).toBeInTheDocument();
    // `compact={false}` keeps the words on a phone (onboarding).
    phone = true;
    inLearn(<TextLangSwitch languages={BOTH} compact={false} className="lp-x" />);
    expect(screen.getByRole("radio", { name: "Hinglish" })).toBeInTheDocument();
  });

  it("shows nothing when the server did not say the item's languages", () => {
    const { container } = inLearn(<TextLangSwitch languages={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("gives way to the one-language note for an item in English only", () => {
    inLearn(<TextLangSwitch languages={["en"]} served="en" />);
    expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
    expect(screen.getByText(TL.en[0])).toHaveAttribute("lang", "en");
  });
});

describe("the one-language note", () => {
  it("is a quiet English pill, with no promise, for a learner who has not picked Hinglish", async () => {
    const { container } = inLearn(<OneLangNote />);
    expect(container.querySelector(".tl-only")).toHaveTextContent("English");
    expect(screen.queryByText(TL.onlyEn[0])).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("says it is in English only for now once the learner chose Hinglish themselves (F1-A5)", async () => {
    act(() => chooseTextLang("hi-Latn"));
    const { container } = inLearn(<OneLangNote served="en" />);
    expect(screen.getByText(TL.onlyEn[0])).toHaveClass("ln-faint");
    expect(await violations(container)).toEqual([]);
    act(() => chooseTextLang("en"));
    expect(screen.queryByText(TL.onlyEn[0])).not.toBeInTheDocument();
  });

  it("names a Hinglish-only item's language, marked en-IN", () => {
    inLearn(<OneLangNote served="hi-Latn" />);
    expect(screen.getByText(TL.hg[0])).toHaveAttribute("lang", "en-IN");
  });
});

describe("the site's Hinglish switch (learn-config reading.hinglish, TP1 L3)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    act(() => setReadingOn(true));
  });

  it("off, shows neither the switch nor the note, on any screen, without waiting for the shell", async () => {
    const api = fakeApi();
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, reading: { hinglish: false } } });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    const { container } = inLearn(
      <>
        <TextLangSwitch languages={BOTH} />
        <OneLangNote served="en" />
      </>,
    );
    // The default (on) until the site answers; then off: nothing, and content is asked for in English.
    expect(screen.getByRole("radiogroup", { name: TL.label[0] })).toBeInTheDocument();
    await waitFor(() => expect(container).toBeEmptyDOMElement());
    expect(textChoice()).toBeNull();
    // The learner's choice is kept for when Hinglish comes back.
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
  });

  it("a site setting kept from the last visit holds from the first render", () => {
    fakeApi();
    localStorage.setItem("parikshaa.learn.config.demo", JSON.stringify({ ...DEFAULT_LEARN_CONFIG, reading: { hinglish: false } }));
    const { container } = inLearn(<TextLangSwitch languages={BOTH} />);
    expect(container).toBeEmptyDOMElement();
    expect(textChoice()).toBeNull();
  });

  it("onboarding's question follows the site's settings", async () => {
    const api = fakeApi();
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, reading: { hinglish: false } } });
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <LearnProvider value={learn}>
          <LearnDataProvider site="demo">
            <ReadingChoice className="lp-read">
              <TextLangSwitch languages={BOTH} compact={false} />
              <p>Help</p>
            </ReadingChoice>
          </LearnDataProvider>
        </LearnProvider>
      </QueryClientProvider>,
    );
    // The default (on) until the site answers; then off: no question.
    expect(screen.getByText("Help")).toBeInTheDocument();
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });
});
