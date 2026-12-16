import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { ConsoleClient } from "../api.ts";
import type { ContentGateProblem } from "../learn-admin-api.ts";
import { ContentForm } from "./ContentForm.tsx";
import type { Item, Lang } from "./content-form/model.ts";

/** The content editor's form view (TP1 L7): extras, lessons and MCQs in English and Hinglish, against a held item. */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const dsa = (): Item => ({
  schema: "parikshaa.content/dsa-problem@1",
  slug: "two-sum",
  version: 2,
  text_language: "en",
  title: "Two sum",
  difficulty: "easy",
  level: "L1",
  tags: { topics: ["arrays"], companies: [{ name: "Acme", source: "exp-12", verified: true }] },
  statement: "Find two numbers that add up to the target.",
  solutions: [{ lang: "python", role: "reference", src: "print(1)" }],
  hints: ["Look at every pair of numbers first.", "A map of the values seen so far helps."],
  related: ["three-sum", "pair-count"],
  translations: { "hi-Latn": { title: "Do ka jod", hints: ["Pehle har pair ko dekho, dhyan se."] } },
});

const lesson = (): Item => ({
  schema: "parikshaa.content/lesson@1",
  slug: "arrays-intro",
  version: 1,
  text_language: "en",
  title: "What an array is",
  est_minutes: 12,
  outcomes: ["Say what an array is and why.", "Read an element by its index."],
  sections: [
    { kind: "why", heading: "Why arrays", body: "Many values, one name." },
    { kind: "concept", heading: "Indexes", body: "Counting from zero." },
  ],
  quiz: [{ stem: "First index?", options: ["0", "1"], correct: 0, explanation: "Zero-based." }],
  revision_card: { front: "kept" },
});

const mcq = (): Item => ({
  schema: "parikshaa.content/mcq@1",
  slug: "apt-percent-1",
  version: 1,
  text_language: "en",
  title: "Ten percent",
  kind: "mcq",
  stem: "What is 10% of 50?",
  options: ["5", "10", "15", "50"],
  correct: 0,
  explanation: "50 × 0.1 = 5.",
  time_target_sec: 60,
});

/** The form over an item it holds, as the editor holds one: `held()` is the item now. */
function show(start: Item, options: { lang?: Lang; problems?: readonly ContentGateProblem[]; client?: Partial<ConsoleClient> } = {}) {
  let now = start;
  function Holder() {
    const [value, setValue] = useState<Item>(start);
    now = value;
    return (
      <ContentForm
        item={{ ns: "dsa", slug: String(start["slug"]) }}
        value={value}
        onChange={setValue}
        {...(options.lang === undefined ? {} : { lang: options.lang })}
        {...(options.problems === undefined ? {} : { problems: options.problems })}
        {...(options.client === undefined ? {} : { client: options.client as ConsoleClient })}
      />
    );
  }
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const view = render(
    <QueryClientProvider client={queryClient}>
      <Holder />
    </QueryClientProvider>,
  );
  return { ...view, held: () => now };
}

describe("ContentForm: a problem's extras", () => {
  it("edits a hint and keeps every field the form does not show", async () => {
    const { held } = show(dsa());
    const hint = screen.getByLabelText("Hint 2");
    await userEvent.clear(hint);
    await userEvent.type(hint, "Keep a map of values seen.");
    expect(held()["hints"]).toEqual(["Look at every pair of numbers first.", "Keep a map of values seen."]);
    const { hints: _a, ...rest } = held();
    const { hints: _b, ...was } = dsa();
    expect(rest).toEqual(was);
  });

  it("adds, moves and removes list entries, and the Hinglish follows by position", async () => {
    const { held } = show(dsa());
    await userEvent.click(screen.getByRole("button", { name: "Move hint 1 down" }));
    expect((held()["hints"] as string[])[1]).toBe("Look at every pair of numbers first.");
    // Focus goes with the hint: it is hint 2 now, the last, so its "up" button.
    await waitFor(() => expect(screen.getByRole("button", { name: "Move hint 2 up" })).toHaveFocus());
    expect((held()["translations"] as Record<string, { hints: string[] }>)["hi-Latn"]!.hints).toEqual(["", "Pehle har pair ko dekho, dhyan se."]);
    await userEvent.click(screen.getByRole("button", { name: "Add a doubt" }));
    await userEvent.type(screen.getByLabelText("Question"), "Why a map?");
    expect(held()["doubts"]).toEqual([{ q: "Why a map?", a: "" }]);
    await userEvent.click(screen.getByRole("button", { name: "Remove doubt 1" }));
    expect(held()).not.toHaveProperty("doubts");
    await waitFor(() => expect(screen.getByRole("button", { name: "Add a doubt" })).toHaveFocus());
  });

  it("adds a predict question with exactly four options and marks the right one", async () => {
    const { held } = show(dsa());
    await userEvent.click(screen.getByRole("checkbox", { name: /predict the output/ }));
    const turn = screen.getByRole("region", { name: "Now your turn" });
    expect(within(turn).getAllByRole("radio")).toHaveLength(4);
    expect(within(turn).queryByRole("button", { name: /Add/ })).toBeNull();
    await userEvent.click(within(turn).getByRole("radio", { name: "Right answer: option 3" }));
    expect((held()["check"] as { correct: number }).correct).toBe(2);
    await userEvent.type(within(turn).getByLabelText("Option 1"), "3");
    await userEvent.type(within(turn).getByLabelText("Option 2"), "3");
    expect(within(turn).getByText(/Two options say the same thing/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox", { name: /predict the output/ }));
    expect(held()).not.toHaveProperty("check");
  });

  it("sets the level, companies and video, and says what is wrong at once", async () => {
    const { held } = show(dsa());
    await userEvent.selectOptions(screen.getByLabelText("Level"), "L2");
    expect(held()["level"]).toBe("L2");
    const video = screen.getByLabelText("Video link");
    await userEvent.type(video, "http://example.com/v");
    expect(video).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("A link starting with https://.")).toBeInTheDocument();
    await userEvent.clear(video);
    expect(held()).not.toHaveProperty("video_url");
    await userEvent.click(screen.getByRole("button", { name: "Add another company" }));
    expect((held()["tags"] as { companies: unknown[] }).companies[1]).toEqual({ name: "", source: "", verified: true });
  });

  it("adds a similar problem by slug, with suggestions from the content list", async () => {
    const contentItems = vi.fn(async () => ({ items: [{ slug: "four-sum", title: "Four sum" }], next: null }));
    const request = vi.fn(async (path: string) => {
      if (path.startsWith("/practice-admin/content/items")) return contentItems();
      throw new Error(path);
    });
    const { held, container } = show(dsa(), { client: { request } as unknown as Partial<ConsoleClient> });
    const slug = screen.getByLabelText("Add a problem by its slug");
    await userEvent.type(slug, "two-sum");
    expect(screen.getByText("Not the problem itself.")).toBeInTheDocument();
    await userEvent.clear(slug);
    await userEvent.type(slug, "four-sum");
    await waitFor(() => expect(container.querySelector("datalist option[value='four-sum']")).not.toBeNull());
    expect(request).toHaveBeenCalledWith(expect.stringContaining("type=dsa"));
    await userEvent.type(slug, "{Enter}");
    expect(held()["related"]).toEqual(["three-sum", "pair-count", "four-sum"]);
    expect(slug).toHaveValue("");
  });

  it("writes Hinglish only: the English item stays as it was, and lists cannot change there", async () => {
    const { held } = show(dsa());
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(screen.getByText(/Writing the Hinglish words/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Add/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Move hint/ })).toBeNull();
    expect(screen.getByLabelText("Level")).toBeDisabled();
    const hint = screen.getByLabelText("Hint 2");
    expect(hint).toHaveAttribute("lang", "hi-Latn");
    expect(screen.getByText("A map of the values seen so far helps.")).toBeInTheDocument();
    await userEvent.type(hint, "Dekhe hue values ka map.");
    expect(held()["hints"]).toEqual(dsa()["hints"]);
    expect((held()["translations"] as Record<string, Record<string, unknown>>)["hi-Latn"]).toEqual({ title: "Do ka jod", hints: ["Pehle har pair ko dekho, dhyan se.", "Dekhe hue values ka map."] });
  });

  it("takes the language from the editor when it has its own switch", () => {
    show(dsa(), { lang: "hi-Latn" });
    expect(screen.queryByRole("radiogroup", { name: "Language being written" })).toBeNull();
    expect(screen.getByLabelText("Hint 1")).toHaveValue("Pehle har pair ko dekho, dhyan se.");
  });

  it("shows the last check's problems at their fields", () => {
    show(dsa(), { problems: [{ gate: "schema", path: "/hints/0", message: "hints[0]: too vague" }] });
    expect(screen.getByLabelText("Hint 1")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("hints[0]: too vague")).toBeInTheDocument();
  });

  it("has no axe violations in either language", async () => {
    const { container } = show({ ...dsa(), check: { stem: "Output?", options: ["1", "2", "3", "4"], correct: 1, explanation: "Because." }, doubts: [{ q: "Why a map?", a: "Fast." }] });
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(await violations(container)).toEqual([]);
  });
});

describe("ContentForm: a lesson", () => {
  it("edits sections and shows them as Learn's contents", async () => {
    const { held } = show(lesson());
    const toc = screen.getByRole("navigation", { name: /On this page/ });
    expect(within(toc).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Why arrays", "Indexes"]);
    expect(screen.getByText("Needs at least 5.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add another section" }));
    expect(within(toc).getByText("Section 3 has no heading yet")).toBeInTheDocument();
    fireEvent.change(screen.getAllByLabelText("Heading")[2]!, { target: { value: "Out of range" } });
    expect(within(toc).getByText("Out of range")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Move section 3 up" }));
    expect((held()["sections"] as { heading: string }[]).map((s) => s.heading)).toEqual(["Why arrays", "Out of range", "Indexes"]);
    expect(held()["revision_card"]).toEqual({ front: "kept" });
  });

  it("edits minutes, video in each language, and a quiz question", async () => {
    const { held } = show(lesson());
    fireEvent.change(screen.getByLabelText("Minutes to read"), { target: { value: "20" } });
    expect(held()["est_minutes"]).toBe(20);
    await userEvent.type(screen.getByLabelText("Video link"), "https://player.vimeo.com/video/1");
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    await userEvent.type(screen.getByLabelText("Video link"), "https://player.vimeo.com/video/2");
    expect(held()["video_url"]).toBe("https://player.vimeo.com/video/1");
    expect((held()["translations"] as Record<string, Record<string, unknown>>)["hi-Latn"]).toEqual({ video_url: "https://player.vimeo.com/video/2" });
    await userEvent.click(screen.getByRole("radio", { name: "English (original)" }));
    await userEvent.click(screen.getByRole("button", { name: "Add another option" }));
    expect((held()["quiz"] as { options: string[] }[])[0]!.options).toEqual(["0", "1", ""]);
  });

  it("has no axe violations", async () => {
    const { container } = show({ ...lesson(), sections: [{ kind: "concept", heading: "Code", body: "See.", code: [{ lang: "python", src: "print(1)" }] }] });
    expect(await violations(container)).toEqual([]);
  });
});

describe("ContentForm: an MCQ", () => {
  it("keeps the right option with its option when options move", async () => {
    const { held } = show(mcq());
    await userEvent.click(screen.getByRole("button", { name: "Move option 1 down" }));
    expect(held()["options"]).toEqual(["10", "5", "15", "50"]);
    expect(held()["correct"]).toBe(1);
    await userEvent.selectOptions(screen.getByLabelText("The right option"), "Option 4");
    expect(held()["correct"]).toBe(3);
    // Four options at least: one more first, then the first can go.
    expect(screen.getByRole("button", { name: "Remove option 1" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Add another option" }));
    await userEvent.click(screen.getByRole("button", { name: "Remove option 1" }));
    expect(held()["options"]).toEqual(["5", "15", "50", ""]);
    expect(held()["correct"]).toBe(2);
  });

  it("keeps each wrong option's mistake with its option, and asks again when the right option is removed", async () => {
    const { held } = show({ ...mcq(), options: ["5", "10", "15", "50", "1"], distractors: [{ option: 1, mistake: "Took 20%" }] });
    await userEvent.click(screen.getByRole("button", { name: "Move option 2 up" }));
    expect(held()["options"]).toEqual(["10", "5", "15", "50", "1"]);
    expect(held()["correct"]).toBe(1);
    expect(held()["distractors"]).toEqual([{ option: 0, mistake: "Took 20%" }]);
    await userEvent.click(screen.getByRole("button", { name: "Remove option 2" }));
    expect(held()).not.toHaveProperty("correct");
    expect(held()["distractors"]).toEqual([{ option: 0, mistake: "Took 20%" }]);
    expect(screen.getByText("Choose the right option.")).toBeInTheDocument();
    expect(screen.getByLabelText("The right option")).toHaveAttribute("aria-invalid", "true");
  });

  it("asks for the number when the answer is typed", async () => {
    const { held, container } = show(mcq());
    await userEvent.selectOptions(screen.getByLabelText("Answer kind"), "numeric");
    fireEvent.change(screen.getByLabelText("The right number"), { target: { value: "5" } });
    expect(held()["answer"]).toBe(5);
    expect(screen.queryByLabelText("The right option")).toBeNull();
    expect(await violations(container)).toEqual([]);
  });
});

describe("ContentForm: what it does not draw", () => {
  it("draws nothing without a parsed item, and says when a type has no form", () => {
    const { container, rerender } = render(<ContentForm item={null} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<ContentForm item={null} value="{ not json" onChange={() => undefined} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<ContentForm item={null} value={{ schema: "parikshaa.content/project@1" }} onChange={() => undefined} />);
    expect(screen.getByText(/has no form yet/)).toBeInTheDocument();
  });
});
