const form = document.querySelector("#gas-form");
const mobile = document.querySelector("#mobile");
const pin = document.querySelector("#pin");
const booked = document.querySelector("#booked");
const fields = [mobile, pin];

function errorOf(field) {
  return document.querySelector(`#${field.id}-error`);
}

// Brings the message of a field up to date, and says whether the field is right.
function show(field) {
  const problem = problemWith(field);
  errorOf(field).textContent = problem;
  if (problem === "") field.removeAttribute("aria-invalid");
  else field.setAttribute("aria-invalid", "true");
  return problem === "";
}

for (const field of fields) {
  let wasWrong = false;
  field.addEventListener("blur", () => {
    if (field.value !== "" && !show(field)) wasWrong = true;
  });
  field.addEventListener("input", () => {
    if (wasWrong || errorOf(field).textContent !== "") show(field);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const wrong = fields.filter((field) => !show(field));

  booked.textContent = wrong.length === 0 ? "Cylinder booked" : "";
  if (wrong.length > 0) wrong[0].focus();
});
