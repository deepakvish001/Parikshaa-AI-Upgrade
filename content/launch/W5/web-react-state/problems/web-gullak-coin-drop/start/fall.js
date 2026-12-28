const neck = document.querySelector("#neck");
let stuck = [];

// Puts one coin into the neck of the gullak. It sticks there. When it falls in, `landed` is called.
export function fall(landed) {
  stuck.push(landed);
  neck.append(document.createElement("span"));
}

// Shake the gullak: all stuck coins fall in, one after the other.
export function shake() {
  const falling = stuck;
  stuck = [];
  neck.replaceChildren();
  falling.forEach((landed) => landed());
}
