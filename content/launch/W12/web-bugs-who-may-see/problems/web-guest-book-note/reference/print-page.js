import { page, escape, townsOf } from "./html.js";

const line = (note) => `
      <li><strong>${escape(note.title)}</strong> ${escape(note.text)} <em>${escape(note.name)}</em></li>`;

/** The whole book on paper, town by town, for the owner's album. */
export function printPage(notes) {
  const part = (town) => `
    <h2>From ${escape(town)}</h2>
    <ul>${notes.filter((note) => note.town === town).map(line).join("")}
    </ul>`;
  return page("For the album | Nilgiri Nest", `
    <main class="paper">
    <h1>Our guest book, ${notes.length} notes</h1>${townsOf(notes).map(part).join("")}
    </main>`);
}
