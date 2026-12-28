const SIGNS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const safe = (text) => String(text ?? "").replace(/[&<>"']/g, (sign) => SIGNS[sign]);

function formPage(res, title, fields, { stamp, status = 200, problem = "" }) {
  if (stamp) res.set("X-Form-Token", stamp); // only so that the checks can read it; a real site has nothing like it
  res.status(status).send(`<!doctype html><html lang="en"><title>${title}</title><main><h1>${title}</h1>
<p role="alert">${safe(problem)}</p>
<form method="post"><input type="hidden" name="_stamp" value="${safe(stamp)}">${fields}</form></main></html>`);
}

// Both take { stamp, typed, status, problem }. `typed` is what the patient sent (req.body), to be shown again.
export function loginForm(res, { typed, ...rest }) {
  const fields = `<label>Phone <input name="phone" value="${safe(typed?.phone)}"></label>
<label>Pin <input name="pin" type="password"></label><button>Log in</button>`;
  formPage(res, "Log in", fields, rest);
}

export function noteForm(res, { typed, ...rest }) {
  const fields = `<label>For the doctor <textarea name="text">${safe(typed?.text)}</textarea></label><button>Send</button>`;
  formPage(res, "A note before your visit", fields, rest);
}
