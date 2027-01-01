import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RoomsClient } from "./client.ts";
import OfferPage from "./OfferPage.tsx";
import { at, axeProblems, ID, JUDGED, OFFER, offline, openRoom, refused, T0 } from "./testing.tsx";

/** The offer (docs/HIRE-V2.md §10 S13, P17, B31–B33). */

vi.mock("./client.ts", async (real) => (await import("./mocks.ts")).plainClient(real));
vi.mock("../hire/queries.ts", async (real) => (await import("./mocks.ts")).plainMe(real));

// The page's own clock too: a day of another year says its year.
beforeEach(() => void vi.useFakeTimers({ now: T0, toFake: ["Date"] }));
afterEach(() => void vi.useRealTimers());

const ACCEPTED = { ...OFFER, status: "accepted" as const, respondedAt: new Date(T0).toISOString() };
const open = (over: Partial<Record<keyof RoomsClient, unknown>> = {}, of = at("offer")) => openRoom(OfferPage, { now: vi.fn(() => T0), offer: vi.fn(async () => OFFER), stepUp: vi.fn(async () => undefined), ...over }, of);
const press = (name: RegExp | string) => fireEvent.click(screen.getByRole("button", { name }));
const enter = async (code: string) => fireEvent.change(await screen.findByRole("textbox", { name: "Code from the email" }), { target: { value: code } });

describe("the offer", () => {
  it("says what is offered, in rupees, and sends no code until an answer is chosen", async () => {
    const { client } = open({ offer: vi.fn(async () => ({ ...OFFER, note: "We liked your payout service." })) });
    expect(await screen.findByRole("heading", { level: 1, name: "Dev, we would like you to join us" })).toBeVisible();
    for (const words of ["₹17,00,000", "₹15,00,000", "₹2,00,000", "8 Feb 2027", "We liked your payout service.", /^Answer by 5 Jan/]) expect(screen.getByText(words)).toBeVisible();
    expect(client.stepUp).not.toHaveBeenCalled();
    expect(document.body.textContent).not.toMatch(JUDGED);
    expect(await axeProblems()).toEqual([]);
  });

  it("is accepted with the mailed code, and says what comes next", async () => {
    const { client } = open({ answerOffer: vi.fn(async () => ACCEPTED) });
    await screen.findByRole("heading", { level: 1 });
    press("Accept offer");
    const dialog = screen.getByRole("dialog", { name: "Accept this offer?" });
    expect(await within(dialog).findByText(/We sent a six-digit code to dev@example.com/)).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    const accept = within(dialog).getByRole("button", { name: "Accept offer" });
    expect(accept).toBeDisabled();
    await enter("123 456");
    fireEvent.click(accept);
    expect(await screen.findByRole("heading", { level: 1, name: "Welcome, Dev" })).toHaveFocus();
    expect(client.answerOffer).toHaveBeenCalledWith(ID, { offerId: "offer-1", accept: true, code: "123456" });
    expect(client.stepUp).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading", { name: "What happens next" })).toBeVisible();
    expect(screen.getByText(/Nobody may ask you for money/)).toBeVisible();
    expect(await axeProblems()).toEqual([]);
  });

  it("is declined only with a reason", async () => {
    const { client } = open({ answerOffer: vi.fn(async () => ({ ...OFFER, status: "declined" })) });
    await screen.findByRole("heading", { level: 1 });
    press("Decline");
    const dialog = screen.getByRole("dialog", { name: "Decline this offer?" });
    await enter("123456");
    const decline = within(dialog).getByRole("button", { name: "Decline" });
    expect(decline).toBeDisabled();
    fireEvent.change(within(dialog).getByRole("combobox", { name: "Why are you declining?" }), { target: { value: "location" } });
    fireEvent.click(decline);
    expect(await screen.findByRole("heading", { level: 1, name: "You declined this offer" })).toBeVisible();
    expect(client.answerOffer).toHaveBeenCalledWith(ID, { offerId: "offer-1", accept: false, reason: "location", code: "123456" });
    expect(screen.queryByRole("button", { name: "Accept offer" })).toBeNull();
  });

  it("says that a code is wrong and lets them enter another", async () => {
    const answerOffer = vi.fn().mockRejectedValueOnce(refused("code", "That code is not right, or has expired. Ask for a new one")).mockResolvedValue(ACCEPTED);
    open({ answerOffer });
    await screen.findByRole("heading", { level: 1 });
    press("Accept offer");
    await enter("111111");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Accept offer" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("That code is not right");
    expect(screen.getByRole("textbox")).toHaveValue("");
    expect(screen.getByRole("textbox")).toHaveFocus();
    await enter("222222");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Accept offer" }));
    expect(await screen.findByRole("heading", { name: "Welcome, Dev" })).toBeVisible();
  });

  it("says when the code was not sent, and can send it again", async () => {
    const stepUp = vi.fn().mockRejectedValueOnce(offline()).mockResolvedValue(undefined);
    open({ stepUp });
    await screen.findByRole("heading", { level: 1 });
    press("Accept offer");
    expect(await screen.findByRole("alert")).toHaveTextContent(/You are not connected/);
    press("Send another code");
    expect(await screen.findByText(/We sent a six-digit code/)).toBeVisible();
    expect(screen.getByRole("button", { name: /Send another code in/ })).toBeDisabled();
  });

  it("reads the offer again when it is not what it was", async () => {
    const offer = vi.fn().mockResolvedValueOnce(OFFER).mockResolvedValue({ ...OFFER, status: "expired" });
    open({ offer, answerOffer: vi.fn(async () => Promise.reject(refused("expired", "The last day to answer this offer is over"))) });
    await screen.findByRole("heading", { level: 1 });
    press("Accept offer");
    await enter("123456");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Accept offer" }));
    expect(await screen.findByRole("heading", { level: 1, name: "The time to answer this offer is over" })).toBeVisible();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("cannot be answered while the company is paused", async () => {
    open({}, at("offer", { company: { name: "Tarang Systems", publicId: "PKC-1", paused: true } }));
    expect(await screen.findByText(/your offer waits/)).toBeVisible();
    expect(screen.getByRole("button", { name: "Accept offer" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decline" })).toBeDisabled();
  });

  it("gives the letter as a file", async () => {
    const { client } = open({ letter: vi.fn(async () => new Blob(["%PDF"])) });
    const made = vi.fn(() => "blob:offer");
    Object.assign(URL, { createObjectURL: made, revokeObjectURL: vi.fn() });
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    await screen.findByRole("heading", { level: 1 });
    press("Download the letter (PDF)");
    await waitFor(() => expect(click).toHaveBeenCalledTimes(1));
    expect(client.letter).toHaveBeenCalledWith(ID);
    click.mockRestore();
  });
});

describe("before joining", () => {
  it("takes that they are coming", async () => {
    const { client } = open({ offer: vi.fn(async () => ACCEPTED), joining: vi.fn(async () => undefined) });
    expect(await screen.findByRole("heading", { name: "Still coming on 8 Feb 2027?" })).toBeVisible();
    press("Yes, I am coming");
    expect(await screen.findByText("Good. Tarang Systems knows that you are coming.")).toBeVisible();
    expect(client.joining).toHaveBeenCalledWith(ID, true, "");
  });

  it("sends what they want to talk about, and keeps it when it did not go", async () => {
    const joining = vi.fn().mockRejectedValueOnce(offline()).mockResolvedValue(undefined);
    open({ offer: vi.fn(async () => ACCEPTED), joining });
    await screen.findByRole("heading", { name: /Still coming/ });
    press("I want to talk first");
    const box = screen.getByRole("textbox", { name: "What do you want to talk about?" });
    expect(box).toHaveFocus();
    fireEvent.change(box, { target: { value: "My exams end on 12 Feb" } });
    press("Send");
    expect(await screen.findByRole("alert")).toHaveTextContent(/Not sent/);
    expect(box).toHaveValue("My exams end on 12 Feb");
    press("Send");
    expect(await screen.findByText(/has your message/)).toBeVisible();
    expect(joining).toHaveBeenLastCalledWith(ID, false, "My exams end on 12 Feb");
  });

  it("asks no more once the joining day has passed", async () => {
    open({ offer: vi.fn(async () => ACCEPTED), now: vi.fn(() => Date.parse("2027-02-09T06:00:00Z")) });
    await screen.findByRole("heading", { name: "Welcome, Dev" });
    expect(screen.queryByRole("heading", { name: /Still coming/ })).toBeNull();
  });
});
