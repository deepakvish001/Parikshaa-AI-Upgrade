import { describe, expect, it } from "vitest";
import { baseHeaders, pagePolicy, PERMISSIONS_POLICY } from "./page-headers.js";

/** Every page's headers (ROADMAP §11), with what a proctored contest asks of the browser (docs/learn/CONTEST.md §6.8). */

const features = (policy: string) => new Map(policy.split(",").map((part) => part.trim().split("=") as [string, string]));

describe("the permissions policy", () => {
  it("lets this origin alone use the camera, the microphone, the screen, full screen, a wake lock and the keyboard", () => {
    const policy = features(baseHeaders()["permissions-policy"]!);
    for (const feature of ["camera", "microphone", "display-capture", "fullscreen", "screen-wake-lock", "keyboard-map"]) expect(policy.get(feature)).toBe("(self)");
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
