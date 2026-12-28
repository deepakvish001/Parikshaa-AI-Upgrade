export interface Question {
  text: string;
  marks: number;
}

export interface Section {
  name: string;
  questions: Question[];
}

export interface Paper {
  title: string;
  sections: Section[];
}

/** Our own error: the message says where a paper is wrong. */
export class PaperError extends Error {}

/** The parts of the page. `text` is the field for pasting, `check` its button. */
export interface Desk {
  files: HTMLButtonElement[];
  text: HTMLTextAreaElement;
  check: HTMLButtonElement;
  fault: HTMLElement;
  paper: HTMLElement;
}

function make(tag: string, text: string, className = ""): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

/** The paper on the page, with its total. */
export function paperView(paper: Paper): HTMLElement {
  const sheet = document.createElement("article");
  sheet.append(make("h2", paper.title));
  let total = 0;
  for (const section of paper.sections) {
    const list = document.createElement("ol");
    for (const question of section.questions) {
      const row = make("li", `${question.text} `);
      row.append(make("span", `[${question.marks}]`, "marks"));
      list.append(row);
      total += question.marks;
    }
    sheet.append(make("h3", section.name), list);
  }
  sheet.append(make("p", `Total marks: ${total}`, "total"));
  return sheet;
}
