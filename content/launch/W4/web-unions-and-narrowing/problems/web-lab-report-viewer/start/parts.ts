import type { Report } from "./server";

/** The three places of the page that the viewer fills. */
export interface Parts {
  list: HTMLElement;
  status: HTMLElement;
  panel: HTMLElement;
}

function element(tag: string, text: string): HTMLElement {
  const made = document.createElement(tag);
  made.textContent = text;
  return made;
}

/** The report itself: a heading and its values. */
export function reportCard(report: Report): HTMLElement {
  const card = document.createElement("article");
  card.append(element("h2", report.title));
  if (report.rows.length === 0) {
    card.append(element("p", "No values in this report."));
    return card;
  }
  const values = document.createElement("dl");
  for (const row of report.rows) {
    const line = document.createElement("div");
    line.append(element("dt", row.name), element("dd", row.value));
    values.append(line);
  }
  card.append(values);
  return card;
}
