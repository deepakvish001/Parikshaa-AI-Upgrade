import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { baseHeaders, isCallPage, isNotebookPage, isPreviewPage, notebookHeaders, pagePolicy, previewHeaders, PERMISSIONS_POLICY, VIDEO_FRAME_ORIGINS } from "./page-headers.js";

/** Every page's headers (ROADMAP §11), with what a proctored contest asks of the browser (docs/learn/CONTEST.md §6.8). */

const features = (policy: string) => new Map(policy.split(",").map((part) => part.trim().split("=") as [string, string]));

describe("the permissions policy", () => {
  it("lets this origin alone use the camera, the microphone, the screen, full screen, a wake lock and the keyboard", () => {
    const policy = features(baseHeaders()["permissions-policy"]!);
    for (const feature of ["camera", "microphone", "display-capture", "screen-wake-lock", "keyboard-map"]) expect(policy.get(feature)).toBe("(self)");
    // Full screen: this origin, and the video players Learn frames (TP1 L3), for their own full-screen button.
    expect(policy.get("fullscreen")).toBe('(self "https://www.youtube-nocookie.com" "https://player.vimeo.com")');
    expect(policy.get("geolocation")).toBe("()");
    expect(policy.get("payment")).toBe("(self)");
    expect(baseHeaders()["permissions-policy"]).toBe(PERMISSIONS_POLICY);
  });

  it("leaves a contest page's scripts as they were: this origin's, no eval, no WebAssembly", () => {
    const csp = pagePolicy("/practice/nit-practice/contest/weekly-1");
    expect(csp).toContain("script-src 'self' https://*.razorpay.com;");
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).not.toContain("wasm-unsafe-eval");
    // The face model's weights come from this site.
    expect(csp).toContain("connect-src 'self'");
  });
});

describe("video players in frames (TP1 L3)", () => {
  it("lets a practice site's pages frame the two privacy-friendly players, and no other page any", () => {
    expect(VIDEO_FRAME_ORIGINS).toEqual(["https://www.youtube-nocookie.com", "https://player.vimeo.com"]);
    const frames = (path: string) => /frame-src ([^;]+)/.exec(pagePolicy(path))?.[1];
    expect(frames("/practice/nit-practice/lessons/two-pointers")).toBe("https://*.razorpay.com https://www.youtube-nocookie.com https://player.vimeo.com 'self'");
    // Never YouTube's tracking player, nor any host the admin may add (that needs this list widened).
    expect(frames("/practice/nit-practice/lessons/two-pointers")).not.toContain("www.youtube.com");
    expect(frames("/console/billing")).toBe("https://*.razorpay.com");
    expect(frames("/")).toBe("'none'");
    // Nobody may frame Learn itself.
    expect(pagePolicy("/practice/nit-practice/lessons/two-pointers")).toContain("frame-ancestors 'none'");
  });
});

describe("Code Studio's preview page", () => {
  const csp = (env = {}) => previewHeaders(env)["content-security-policy"]!;
  it("is an origin of nobody's, reaches no network, and may be framed by this site alone", () => {
    expect(csp()).toMatch(/^sandbox allow-scripts; default-src 'none'; /);
    expect(csp()).not.toContain("allow-same-origin");
    for (const part of ["connect-src 'none'", "form-action 'none'", "frame-src 'none'", "worker-src 'none'", "base-uri 'none'", "frame-ancestors 'self'"]) expect(csp()).toContain(part);
    expect(csp()).not.toMatch(/https?:|\*/);
    expect(previewHeaders({})["permissions-policy"]).not.toContain("self");
    expect(isPreviewPage("/studio-preview.html?x=1")).toBe(true);
    expect(isPreviewPage("/practice/studio-preview.html")).toBe(false);
  });

  it("moves to a domain of its own by two settings, and refuses anything but an origin", () => {
    const env = { STUDIO_PREVIEW_ORIGIN: "https://preview.example.in", STUDIO_SITE_ORIGIN: "https://learn.example.in/" };
    expect(csp(env)).toMatch(/frame-ancestors 'self' https:\/\/learn\.example\.in$/);
    const frames = /frame-src ([^;]+)/.exec(pagePolicy("/practice/demo", env))![1]!;
    expect(frames.split(" ").at(-1)).toBe("https://preview.example.in");
    expect(frames).not.toContain("'self'");
    expect(pagePolicy("/", env)).toContain("frame-src 'none'");
    for (const bad of ["preview.example.in", "https://a.in/x", "javascript:1", "https://a.in; script-src *"]) expect(() => pagePolicy("/practice/demo", { STUDIO_PREVIEW_ORIGIN: bad }), bad).toThrow(/is an origin/);
  });
});

describe("the frame a Labs notebook's Python runs in", () => {
  const csp = (env = {}) => notebookHeaders(env)["content-security-policy"]!;
  it("alone may run WebAssembly and a worker of its own; it reaches no network and is an origin of nobody's", () => {
    expect(csp()).toMatch(/^sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src 'none'; /);
    expect(csp()).toMatch(/; frame-ancestors 'self'$/);
    expect(csp()).not.toMatch(/allow-same-origin|'unsafe-eval'|https?:|\*/);
    expect(notebookHeaders({})["permissions-policy"]).not.toContain("self");
    expect(csp({ STUDIO_SITE_ORIGIN: "https://learn.example.in" })).toMatch(/frame-ancestors 'self' https:\/\/learn\.example\.in$/);
    expect([isNotebookPage("/notebook-frame.html?x=1"), isNotebookPage("/practice/notebook-frame.html"), isPreviewPage("/notebook-frame.html")]).toEqual([true, false, false]);
    for (const path of ["/", "/practice/demo/labs/mandi", "/practice/demo/contest/weekly-1", "/console/"]) expect(pagePolicy(path), path).not.toContain("unsafe-eval");
    expect(previewHeaders({})["content-security-policy"]).not.toContain("wasm");
  });

  it("has the same policy in the file itself, for wherever it is hosted", async () => {
    const page = await readFile(new URL("../../web/public/notebook-frame.html", import.meta.url), "utf8");
    const inFile = /http-equiv="content-security-policy" content="([^"]+)"/.exec(page)![1]!;
    // A page cannot say `sandbox` or `frame-ancestors` of itself.
    expect(inFile.split("; ").sort()).toEqual(csp().split("; ").filter((part) => !/^(sandbox|frame-ancestors)/.test(part)).sort());
  });
});

describe("the pages a live interview's call is on", () => {
  const reach = (path: string, url?: string) => /connect-src ([^;]+)/.exec(pagePolicy(path, url === undefined ? {} : { LIVEKIT_URL: url }))![1]!;

  it("may reach the video provider, and no other page may", () => {
    for (const path of ["/my", "/my/applications/a1", "/interview-phone", "/console/"]) {
      expect(isCallPage(path), path).toBe(true);
      expect(reach(path, "wss://demo.livekit.cloud"), path).toContain("wss://*.livekit.cloud https://*.livekit.cloud");
      expect(reach(path), path).not.toContain("livekit");
    }
    for (const path of ["/", "/myth", "/jobs/x", "/practice/nit/problems", "/interview-phones"]) expect(reach(path, "wss://demo.livekit.cloud"), path).not.toContain("livekit");
    // One's own server by its name alone.
    expect(reach("/my", "wss://live.example.in")).toBe("'self' wss://live.example.in https://live.example.in");
  });
});
