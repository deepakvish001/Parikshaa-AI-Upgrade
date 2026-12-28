import { escape, page, townsOf } from "./html.js";

const mine = (note, guest) => guest !== undefined && (guest.role === "owner" || note.by === guest.id);

const card = (note, guest) => `
  <article class="note" data-id="${note.id}">
    <h2>${escape(note.title)}</h2>
    <p class="text">${escape(note.text)}</p>
    <p class="by">${escape(note.name)}, <span class="town">${escape(note.town)}</span></p>
    ${mine(note, guest) ? `<p class="tools"><button type="button" class="change">Change</button> <button type="button" class="remove">Remove</button></p>` : ""}
  </article>`;

const townButton = (town) => {
  const safe = town.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<button type="button" data-town="${safe}">${safe}</button>`;
};

const writeForm = (guest) => `
  <form id="write" class="box">
    <h2>Write a note, ${escape(guest.name)}</h2>
    <label>Your town <input name="town" maxlength="100" required></label>
    <label>Title <input name="title" maxlength="100" required></label>
    <label>Note <textarea name="text" rows="4" maxlength="1000" required></textarea></label>
    <button type="submit">Put it in the book</button>
  </form>`;

const signInForm = `
  <form id="signin" class="box">
    <h2>Staying with us? Write a note</h2>
    <label>Room <input name="room" required></label>
    <label>Code on your key ring <input name="code" type="password" required></label>
    <button type="submit">Sign in</button>
  </form>`;

export function bookPage(notes, guest) {
  return page("Guest book | Nilgiri Nest", `
    <header>
      <p class="house">Nilgiri Nest, Coonoor</p>
      <h1>Our guest book</h1>
      ${guest === undefined ? "" : `<button type="button" id="signout">Sign out</button>`}
    </header>
    <nav aria-label="Guests by town">
      <button type="button" data-town="" aria-pressed="true">All towns</button>
      ${townsOf(notes).map(townButton).join("\n      ")}
    </nav>
    <main>
      <section aria-label="Notes">${[...notes].reverse().map((note) => card(note, guest)).join("")}</section>
      <aside>${guest === undefined ? signInForm : writeForm(guest)}
        <p id="message" role="status"></p>
      </aside>
    </main>`);
}
