import { describe, expect, it } from "vitest";
import { baseHeaders, pagePolicy, PERMISSIONS_POLICY, VIDEO_FRAME_ORIGINS } from "./page-headers.js";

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
    expect(frames("/practice/nit-practice/lessons/two-pointers")).toBe("https://*.razorpay.com https://www.youtube-nocookie.com https://player.vimeo.com");
    // Never YouTube's tracking player, nor any host the admin may add (that needs this list widened).
    expect(frames("/practice/nit-practice/lessons/two-pointers")).not.toContain("www.youtube.com");
    expect(frames("/console/billing")).toBe("https://*.razorpay.com");
    expect(frames("/")).toBe("'none'");
    // Nobody may frame Learn itself.
    expect(pagePolicy("/practice/nit-practice/lessons/two-pointers")).toContain("frame-ancestors 'none'");
  });
});
