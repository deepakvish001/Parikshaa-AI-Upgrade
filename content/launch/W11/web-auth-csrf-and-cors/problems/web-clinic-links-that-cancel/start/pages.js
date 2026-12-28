const page = (title, body) => `<!doctype html><html lang="en"><title>${title}</title><main><h1>${title}</h1>${body}</main></html>`;

export const homePage = page("The clinic", `<p><a href="/appointments">My appointments</a></p>`);

export const listPage = (visits) =>
  page("Appointments", `<ul>${visits.map((v) => `<li>${v.doctor}, ${v.at}: ${v.status} <a href="/appointments/${v.id}/cancel">Cancel</a></li>`).join("")}</ul><p><a href="/logout">Log out</a></p>`);

// A page with one question and one button. The button sends a POST to `address`.
export const askPage = (question, address, button) =>
  page(question, `<form method="post" action="${address}"><button>${button}</button></form>`);
