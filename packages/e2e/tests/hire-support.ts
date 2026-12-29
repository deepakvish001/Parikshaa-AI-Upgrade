import { expect, type Browser, type Page } from "@playwright/test";
import { strToU8, zipSync } from "fflate";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOperator } from "../src/database.js";
import { mailTo, type Mail } from "../src/mailbox.js";
import { consoleSignIn, ownerToken, turnOnTwoStep } from "./support.js";

/**
 * One hiring's people, each in a browser of their own: the company's owner, Parikshaa's operator and the candidates.
 * What they do is done on their pages; only what no page does (a day passing, the exam's questions) goes round them.
 */

const port = Number.parseInt(process.env["E2E_PORT"] ?? "4173", 10);

/** Their latest mail whose subject has this in it, waited for as they would: Hire's go out within a second or two. */
export async function mail(to: string, subject: RegExp): Promise<Mail> {
  const found = () => mailTo(port, to).filter((m) => subject.test(m.subject)).at(-1);
  await expect.poll(() => found() !== undefined, { message: `a mail to ${to}: ${subject}`, timeout: 20_000 }).toBe(true);
  return found()!;
}
export const mailsTo = (to: string): readonly Mail[] => mailTo(port, to);

/** The code in the next mail that brings one, once `ask` has asked for it: never an earlier code. */
export async function nextCode(to: string, ask: () => Promise<void>): Promise<string> {
  const codes = () => mailTo(port, to).flatMap((m) => /^(\d{6}) is/.exec(m.subject)?.[1] ?? []);
  const before = codes().length;
  await ask();
  await expect.poll(() => codes().length, { message: `a code to ${to}`, timeout: 20_000 }).toBeGreaterThan(before);
  return codes().at(-1)!;
}

/** Someone's own browser: nothing is shared with anyone else's. */
export async function person(browser: Browser, baseURL: string | undefined): Promise<Page> {
  const context = await browser.newContext({ locale: "en-IN", timezoneId: "Asia/Kolkata", ...(baseURL === undefined ? {} : { baseURL }) });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  return page;
}

export const unique = (): string => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** A Word resume with these lines, as anyone might save one. */
export function resume(lines: readonly string[]): { readonly name: string; readonly mimeType: string; readonly buffer: Buffer } {
  const word = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body>${lines.map((l) => `<w:p><w:r><w:t>${l}</w:t></w:r></w:p>`).join("")}</w:body></w:document>`),
  });
  return { name: "resume.docx", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", buffer: Buffer.from(word) };
}

/** Parikshaa's operator, one of this test's own, signed in to the console with both factors. */
export async function operatorSignIn(page: Page): Promise<void> {
  const operator = await seedOperator(hashPassword);
  const { recoveryCodes } = await turnOnTwoStep(page.request, await ownerToken(page.request, operator), operator.password);
  await consoleSignIn(page, operator, recoveryCodes[0]!);
}
