const CODES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const safe = (text) => String(text).replace(/[&<>"']/g, (char) => CODES[char]);

const page = (title, body) => `<!doctype html><html lang="en"><title>${title}</title><main><h1>${title}</h1>${body}</main></html>`;

export const homePage = page("The clinic", `<p><a href="/appointments">My appointments</a></p>`);

// The form remembers in a hidden field where the patient wanted to go.
export const loginPage = (next) =>
  page(
    "Log in",
    `<form method="post" action="/login"><input type="hidden" name="next" value="${safe(next)}">
<label>Email <input name="email"></label> <label>Password <input name="password" type="password"></label> <button>Log in</button></form>`,
  );

export const appointmentsPage = (patient) => page("Appointments", `<p>${safe(patient.name)}: Dr Meera Nair, 12 January, 10:20</p>`);
