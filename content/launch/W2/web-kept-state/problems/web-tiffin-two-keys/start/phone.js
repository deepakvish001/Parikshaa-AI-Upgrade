// The phone around your page. Nothing to change here.
// It shows the raw text of both keys, puts another phone's texts into the storage and calls your openOrder(),
// and lets the storage run out of room: then localStorage.setItem throws, as on a real full phone.
{
  const phones = {
    "new": [null, null],
    "good": ['{"version":4,"menu":"Rajma chawal"}', '{"version":4,"people":3}'],
    "cut": ['{"version":8,"menu":"Sambar rice"}', '{"version":7,"people":5}'],
    "menu-only": ['{"version":3,"menu":"Bhindi paratha"}', null],
    "broken": ['{"version":6,"menu":"Sambar rice"}', '{"version":6,"peo'],
    "null": ['{"version":2,"menu":"Rajma chawal"}', "null"],
    "old": ['{"menu":"Sambar rice"}', '{"people":6}'],
  };
  const KEYS = ["tiffin-menu", "tiffin-people"];
  const real = window.localStorage;
  let room = "enough";
  let held = {};
  let grown = null;

  // Remembers what the phone holds now: these texts always fit again.
  const lookAround = () => {
    held = Object.fromEntries(KEYS.map((key) => [key, real.getItem(key)]));
    grown = null;
  };

  const write = (key, value) => {
    const fits = room === "enough" || held[key] === String(value) || (room === "one" && (grown === null || grown === key));
    if (!fits) throw new DOMException("No room left on this phone", "QuotaExceededError");
    if (held[key] !== String(value)) grown = key;
    real.setItem(key, value);
  };

  // The page's localStorage: the real one, but its writes go through write().
  const guarded = new Proxy(real, {
    get: (_, name) => {
      if (name === "setItem") return write;
      const value = real[name];
      return typeof value === "function" ? value.bind(real) : value;
    },
    set: (_, name, value) => (write(name, value), true),
  });
  Object.defineProperty(window, "localStorage", { value: guarded, configurable: true });

  for (const radio of document.querySelectorAll("[name=room]")) {
    radio.addEventListener("change", () => {
      room = radio.value;
      lookAround();
    });
  }

  for (const button of document.querySelectorAll("[data-phone]")) {
    button.addEventListener("click", () => {
      phones[button.dataset.phone].forEach((text, i) => {
        if (text === null) real.removeItem(KEYS[i]);
        else real.setItem(KEYS[i], text);
      });
      lookAround();
      if (typeof openOrder === "function") openOrder();
    });
  }

  const show = () => {
    for (const key of KEYS) document.querySelector(key.replace("tiffin", "#saved")).textContent = real.getItem(key) ?? "nothing yet";
  };
  show();
  setInterval(show, 100);
}
