import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { LearnProvider, type LearnState } from "./context.tsx";
import { embedUrl, safeVideo, startSeconds, VideoEmbed } from "./video-embed.tsx";

/**
 * A lesson's or a problem's video (video-embed.tsx; TP1 L3, #39): played inside Learn only from an allowed host
 * (learn-config `video.hosts`), YouTube and Vimeo addresses turned into their privacy-friendly players, nothing
 * fetched until the learner presses play; any other address a link out, a non-address nothing.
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
const inLearn = (node: ReactNode) => render(<LearnProvider value={learn}>{node}</LearnProvider>);
const HOSTS = DEFAULT_LEARN_CONFIG.video.hosts;

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

describe("where a video plays", () => {
  it("turns YouTube's addresses into the privacy-friendly player's, with the start time", () => {
    const nocookie = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0";
    expect(embedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ", HOSTS)).toBe(nocookie);
    expect(embedUrl("https://youtu.be/dQw4w9WgXcQ?t=1m30s", HOSTS)).toBe(`${nocookie}&start=90`);
    expect(embedUrl("https://m.youtube.com/shorts/dQw4w9WgXcQ", HOSTS)).toBe(nocookie);
    expect(embedUrl("https://www.youtube.com/embed/dQw4w9WgXcQ?start=42", HOSTS)).toBe(`${nocookie}&start=42`);
    expect(embedUrl("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ", HOSTS)).toBe(nocookie);
    // Not a video's id: a link out.
    expect(embedUrl("https://www.youtube.com/watch?v=short", HOSTS)).toBeNull();
    expect(embedUrl("https://www.youtube.com/@channel", HOSTS)).toBeNull();
  });

  it("turns Vimeo's into its player's, without tracking, with an unlisted video's key", () => {
    expect(embedUrl("https://vimeo.com/76979871", HOSTS)).toBe("https://player.vimeo.com/video/76979871?dnt=1");
    expect(embedUrl("https://vimeo.com/76979871/abc123def0", HOSTS)).toBe("https://player.vimeo.com/video/76979871?dnt=1&h=abc123def0");
    expect(embedUrl("https://player.vimeo.com/video/76979871?h=abc123def0", HOSTS)).toBe("https://player.vimeo.com/video/76979871?dnt=1&h=abc123def0");
    expect(embedUrl("https://vimeo.com/channels/staff", HOSTS)).toBeNull();
  });

  it("plays only from the site's hosts that the page's CSP lets frame, over https: the admin's list narrows", () => {
    expect(embedUrl("http://www.youtube.com/watch?v=dQw4w9WgXcQ", HOSTS)).toBeNull();
    expect(embedUrl("https://videos.example.com/v/1", HOSTS)).toBeNull();
    // A host added beyond the defaults has no frame in the CSP (api page-headers.ts): a link, not a blank frame.
    expect(embedUrl("https://videos.example.com/v/1", [...HOSTS, "videos.example.com"])).toBeNull();
    // YouTube taken off the list: YouTube opens as a link.
    expect(embedUrl("https://youtu.be/dQw4w9WgXcQ", ["player.vimeo.com"])).toBeNull();
    expect(embedUrl("not an address", HOSTS)).toBeNull();
    expect(embedUrl(null, HOSTS)).toBeNull();
  });

  it("reads YouTube's start times and refuses nonsense", () => {
    expect(startSeconds("90")).toBe(90);
    expect(startSeconds("90s")).toBe(90);
    expect(startSeconds("1h2m3s")).toBe(3723);
    expect(startSeconds("0")).toBeNull();
    expect(startSeconds("soon")).toBeNull();
    expect(startSeconds("")).toBeNull();
    expect(startSeconds(null)).toBeNull();
  });

  it("opens only an http(s) address as a link", () => {
    expect(safeVideo("https://example.com/v")).toBe("https://example.com/v");
    expect(safeVideo("javascript:alert(1)")).toBeNull();
    expect(safeVideo("nonsense")).toBeNull();
    expect(safeVideo(null)).toBeNull();
  });
});

describe("the video", () => {
  it("fetches nothing until play is pressed, then plays in a named, sandboxed frame that has the focus", async () => {
    const { container } = inLearn(<VideoEmbed url="https://youtu.be/dQw4w9WgXcQ" title="Two pointers" hosts={HOSTS} />);
    expect(container.querySelector("iframe")).toBeNull();
    const play = screen.getByRole("button", { name: /Play the video/ });
    expect(play).toHaveTextContent("Plays from youtube-nocookie.com");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(play);
    const frame = screen.getByTitle("Video: Two pointers");
    expect(frame.tagName).toBe("IFRAME");
    expect(frame).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1");
    expect(frame).toHaveAttribute("loading", "lazy");
    expect(frame).toHaveAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    expect(frame.getAttribute("sandbox")).toContain("allow-scripts");
    expect(frame.getAttribute("sandbox")).not.toContain("allow-top-navigation");
    expect(document.activeElement).toBe(frame);
  });

  it("starts as the quiet box again for another video", async () => {
    const { container, rerender } = inLearn(<VideoEmbed url="https://youtu.be/dQw4w9WgXcQ" title="One" hosts={HOSTS} />);
    await userEvent.click(screen.getByRole("button", { name: /Play the video/ }));
    expect(container.querySelector("iframe")).not.toBeNull();
    rerender(
      <LearnProvider value={learn}>
        <VideoEmbed url="https://vimeo.com/76979871" title="Two" hosts={HOSTS} />
      </LearnProvider>,
    );
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("button", { name: /Play the video/ })).toHaveTextContent("Plays from player.vimeo.com");
  });

  it("is a link that opens on the other site for any other host, and nothing for a non-address", async () => {
    const { container, rerender } = inLearn(<VideoEmbed url="https://videos.example.com/v/1" title="One" hosts={HOSTS} />);
    const link = screen.getByRole("link", { name: /Watch the video.*Opens on another site/ });
    expect(link).toHaveAttribute("href", "https://videos.example.com/v/1");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(container.querySelector("iframe")).toBeNull();
    expect(await violations(container)).toEqual([]);
    rerender(
      <LearnProvider value={learn}>
        <VideoEmbed url="javascript:alert(1)" title="One" hosts={HOSTS} />
      </LearnProvider>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
