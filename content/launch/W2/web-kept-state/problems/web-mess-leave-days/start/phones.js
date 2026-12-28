// Puts another phone's saved text into the storage, then calls your openDays().
// It also shows the raw text saved under the key "mess-off". Nothing to change here.
{
  const phones = {
    "new": null,
    "last-year": "mon,thu",
    "broken": '["mon","th',
    "extra-day": '["fri","mon","holiday","fri"]',
    "null": "null",
    "number": "3",
    "object": '{"mon":true}',
  };

  for (const button of document.querySelectorAll("[data-phone]")) {
    button.addEventListener("click", () => {
      const text = phones[button.dataset.phone];
      if (text === null) localStorage.removeItem("mess-off");
      else localStorage.setItem("mess-off", text);
      if (typeof openDays === "function") openDays();
    });
  }

  const line = document.querySelector("#saved");
  const show = () => {
    line.textContent = localStorage.getItem("mess-off") ?? "nothing yet";
  };
  show();
  setInterval(show, 100);
}
