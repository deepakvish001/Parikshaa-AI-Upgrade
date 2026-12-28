const form = document.querySelector("#enquiry");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: fields.get("name"),
      mobile: fields.get("phone"),
      course: fields.get("course"),
    }),
  });
  const answer = await response.json();
  message.className = response.ok ? "good" : "bad";
  message.textContent = response.ok
    ? `Thank you. We will call ${answer.phone} about ${answer.name}.`
    : answer.error;
  if (response.ok) form.reset();
});
