import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { configKey, keyHash, sameHash, sebFile, sebJson, sebSettings, type SebSettings } from "./seb-config.js";

/** Safe Exam Browser's file and its Configuration Key, by the rules SEB publishes (seb-config.ts). */

const sha = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const START = "https://exam.test/seb?entry=acme.e1.mac";

describe("the Configuration Key", () => {
  it("is over SEB's own JSON: keys sorted without regard to case, nothing escaped, no white space", () => {
    const settings: SebSettings = {
      URLFilterEnable: true,
      startURL: 'https://a.test/x?q="1"&r=/',
      allowQuit: false,
      browserViewMode: 1,
      originatorVersion: "left out",
      nothing: {},
      rules: [{ regex: false, active: true }],
      Zeta: "é",
    };
    const json = '{"allowQuit":false,"browserViewMode":1,"rules":[{"active":true,"regex":false}],"startURL":"https://a.test/x?q="1"&r=/","URLFilterEnable":true,"Zeta":"é"}';
    const { originatorVersion: _, ...counted } = settings;
    expect(sebJson(counted)).toBe(json);
    expect(configKey(settings)).toBe(sha(json));
  });

  it("does not hang on the order the settings are written in, and changes with any of them", () => {
    const settings = sebSettings("https://exam.test", START);
    const turned = Object.fromEntries(Object.entries(settings).reverse());
    expect(configKey(turned)).toBe(configKey(settings));
    for (const change of [{ allowVirtualMachine: true }, { startURL: `${START}x` }, { URLFilterEnable: false }]) expect(configKey({ ...settings, ...change })).not.toBe(configKey(settings));
    expect(configKey({ ...settings, originatorVersion: "another" })).toBe(configKey(settings));
  });

  it("keeps to settings the rules leave no doubt about", () => {
    const walk = (v: unknown): void => {
      if (typeof v === "string") expect(v).not.toMatch(/["\\\p{Cc}]/u);
      else if (typeof v === "number") expect(Number.isInteger(v)).toBe(true);
      else if (Array.isArray(v)) (expect(v.length).toBeGreaterThan(0), v.forEach(walk));
      else if (typeof v === "object" && v !== null) (expect(Object.keys(v).length).toBeGreaterThan(0), Object.values(v).forEach(walk));
    };
    const settings = sebSettings("https://exam.test", START);
    walk(settings);
    const keys = Object.keys(settings).map((k) => k.toLowerCase());
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("is proved with an address, without its fragment", () => {
    const key = configKey(sebSettings("https://exam.test", START));
    expect(keyHash(`${START}#q3`, key)).toBe(sha(`${START}${key}`));
    expect(sameHash(` ${keyHash(START, key).toUpperCase()}`, keyHash(START, key))).toBe(true);
    expect(sameHash("", keyHash(START, key))).toBe(false);
  });
});

describe("the configuration file", () => {
  it("is a property list with every setting, that opens this site alone and lets the candidate leave", () => {
    const settings = sebSettings("https://exam.test", `${START}&a=<b>`);
    const file = sebFile(settings);
    expect(file).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>\n<!DOCTYPE plist /);
    expect(file).toContain("<key>startURL</key>\n  <string>https://exam.test/seb?entry=acme.e1.mac&amp;a=&lt;b&gt;</string>");
    expect(file).toContain("<key>allowVirtualMachine</key>\n  <false/>");
    expect(file).toContain("<string>exam.test/*</string>");
    expect(file).toContain("<key>allowQuit</key>\n  <true/>");
    for (const key of Object.keys(settings)) expect(file, key).toContain(`<key>${key}</key>`);
    const xml = new RegExp("<(/?)(dict|array|plist)[^>]*>", "g");
    let depth = 0;
    for (const m of file.matchAll(xml)) depth += m[1] === "/" ? -1 : 1;
    expect(depth).toBe(0);
  });
});
