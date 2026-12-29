import type { HireOffer } from "@parikshaa/store";
import { A4, fit, Page, pdf, wrap, type Rgb } from "./pdf.js";

/**
 * An offer as a letter (docs/HIRE-V2.md §10 S13; H4c). Made from the offer
 * each time it is asked for, so it always says what the offer says, whether
 * it was accepted, and when. Served only to the candidate and to those who
 * decide on the application.
 */

const INK: Rgb = [0.42, 0.45, 0.5];
const MARGIN = 56;
const RIGHT = A4.width - MARGIN;
const BOTTOM = A4.height - 90;

const day = (value: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", dateStyle: "long" }).format(new Date(`${value.slice(0, 10)}T00:00:00Z`));
const moment = (value: string) => `${new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "long", timeStyle: "short" }).format(new Date(value))} IST`;
export const lakh = (lpa: number) => `Rs ${lpa.toLocaleString("en-IN", { maximumFractionDigits: 2 })} lakh a year`;

export function offerLetter(o: { readonly company: string; readonly candidate: string; readonly ref: string; readonly offer: Omit<HireOffer, "createdBy"> }): Uint8Array {
  const { offer } = o;
  const pages: Page[] = [];
  let page!: Page;
  let y = 0;
  const turn = () => {
    page = new Page();
    pages.push(page);
    y = MARGIN;
  };
  const paragraph = (text: string, size = 11) => {
    for (const block of text.split(/\r?\n/)) {
      for (const line of block.trim() === "" ? [""] : wrap(block, RIGHT - MARGIN, size)) {
        if (y > BOTTOM) turn();
        page.text(MARGIN, y, line, { size });
        y += size + 5;
      }
    }
    y += 8;
  };
  const row = (label: string, value: string) => {
    if (y > BOTTOM) turn();
    page.text(MARGIN, y, label, { size: 10, color: INK });
    page.text(MARGIN + 150, y, fit(value, RIGHT - MARGIN - 150, 11, true), { size: 11, bold: true });
    y += 22;
  };

  turn();
  page.text(MARGIN, y, fit(o.company, RIGHT - MARGIN, 18, true), { size: 18, bold: true });
  y += 34;
  page.text(MARGIN, y, "Offer of employment", { size: 13, bold: true });
  page.text(RIGHT, y + 2, moment(offer.createdAt), { size: 9, color: INK, align: "right" });
  y += 20;
  page.line(MARGIN, y, RIGHT, y);
  y += 20;
  paragraph(`Dear ${o.candidate},`);
  paragraph(`${o.company} is pleased to offer you the position below.`);
  row("Position", offer.title);
  if (offer.location !== "") row("Location", offer.location);
  row("Pay, all included", lakh(offer.ctcLpa));
  if (offer.fixedLpa !== null) row("Fixed", lakh(offer.fixedLpa));
  if (offer.variableLpa !== null) row("Variable", lakh(offer.variableLpa));
  if (offer.joiningDate !== null) row("Joining date", day(offer.joiningDate));
  row("Answer by", day(offer.expiresOn));
  y += 8;
  if (offer.note !== "") paragraph(offer.note);

  const state =
    offer.status === "accepted" && offer.respondedAt !== null
      ? `Accepted by ${o.candidate} on ${moment(offer.respondedAt)}, signed in with their own email address and confirmed with a code sent to it.`
      : offer.status === "declined" && offer.respondedAt !== null
        ? `Declined on ${moment(offer.respondedAt)}.`
        : offer.status === "withdrawn"
          ? "This offer has been withdrawn."
          : offer.status === "expired"
            ? "This offer was not answered by its last day, and is no longer open."
            : "This offer has not been answered yet.";
  if (y > BOTTOM - 60) turn();
  page.line(MARGIN, y, RIGHT, y);
  y += 14;
  paragraph(state, 10);
  paragraph(`Application ${o.ref}, offer ${offer.id}. Sent through Parikshaa. Neither Parikshaa nor a real employer asks for money for a job.`, 8.5);
  return pdf(pages, `Offer: ${offer.title}, ${o.company}`);
}
