import type { Profile, ProfileDetails } from "./client.ts";

/** A candidate's profile as it is typed, and back: the whole of it on the profile page, a few fields of it when applying. */

export const TEXTS = ["name", "phone", "headline", "location", "currentCompany", "skills"] as const;
export const NUMBERS = { experienceYears: { label: "Years of experience", max: 60, whole: false }, noticeDays: { label: "Notice period in days", max: 365, whole: true }, currentCtcLpa: { label: "Current pay, in lakh a year", max: 1000, whole: false }, expectedCtcLpa: { label: "Expected pay, in lakh a year", max: 1000, whole: false } } as const;
export const LINKS = ["github", "linkedin", "portfolio"] as const;
type Key = (typeof TEXTS)[number] | keyof typeof NUMBERS | (typeof LINKS)[number];
export type ProfileForm = Readonly<Record<Key, string>>;
export type FormFaults = Partial<Record<Key, string>>;

export function formOf(p: Profile): ProfileForm {
  const d = p.details ?? {};
  const n = (value: number | undefined) => (value === undefined ? "" : String(value));
  return {
    name: p.name ?? "",
    phone: p.phone ?? "",
    headline: d.headline ?? "",
    location: d.location ?? "",
    currentCompany: d.currentCompany ?? "",
    skills: (d.skills ?? []).join(", "),
    experienceYears: n(d.experienceYears),
    noticeDays: n(d.noticeDays),
    currentCtcLpa: n(d.currentCtcLpa),
    expectedCtcLpa: n(d.expectedCtcLpa),
    github: d.links?.github ?? "",
    linkedin: d.links?.linkedin ?? "",
    portfolio: d.links?.portfolio ?? "",
  };
}

/** A number as it is typed: null for none, NaN for something else. */
export const numberOf = (typed: string): number | null => (typed.trim() === "" ? null : /^\d+(\.\d+)?$/.test(typed.trim()) ? Number(typed) : Number.NaN);

/** A web address as people write one, made whole; null when it cannot be one. */
function linkOf(typed: string): string | null {
  const whole = /^https?:\/\//i.test(typed) ? typed : `https://${typed}`;
  try {
    const url = new URL(whole);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") && whole.length <= 300 ? whole : null;
  } catch {
    return null;
  }
}

/** What to send, or what to mend. An empty field is left out: the server keeps the profile as it is sent. */
export function profileOf(form: ProfileForm): { readonly faults: FormFaults; readonly value: { readonly name: string | null; readonly phone: string | null; readonly details: ProfileDetails } } {
  const faults: FormFaults = {};
  const details: Record<string, unknown> = {};
  for (const key of ["headline", "location", "currentCompany"] as const) if (form[key].trim() !== "") details[key] = form[key].trim();
  for (const [key, rule] of Object.entries(NUMBERS) as [keyof typeof NUMBERS, (typeof NUMBERS)[keyof typeof NUMBERS]][]) {
    const n = numberOf(form[key]);
    if (n === null) continue;
    if (Number.isNaN(n) || n > rule.max || (rule.whole && !Number.isInteger(n))) faults[key] = `Write a ${rule.whole ? "whole " : ""}number up to ${rule.max}.`;
    else details[key] = n;
  }
  const links: Record<string, string> = {};
  for (const key of LINKS) {
    if (form[key].trim() === "") continue;
    const link = linkOf(form[key].trim());
    if (link === null) faults[key] = "Write a web address, such as https://github.com/asha.";
    else links[key] = link;
  }
  if (Object.keys(links).length > 0) details["links"] = links;
  const skills = [...new Set(form.skills.split(/[,\n]/).map((s) => s.trim()).filter((s) => s !== ""))];
  if (skills.length > 30) faults.skills = "Keep it to 30 skills.";
  else if (skills.some((s) => s.length > 40)) faults.skills = "Put a comma between skills, each at most 40 letters.";
  else if (skills.length > 0) details["skills"] = skills;
  return { faults, value: { name: form.name.trim() === "" ? null : form.name.trim(), phone: form.phone.trim() === "" ? null : form.phone.trim(), details: details as ProfileDetails } };
}
