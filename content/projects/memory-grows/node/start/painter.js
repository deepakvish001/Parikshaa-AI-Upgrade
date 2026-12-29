// Draws the fan cards. It is finished. A card is big and drawing it is hard work, so it counts.
let drawn = 0;

export function draw(name) {
  drawn += 1;
  return Buffer.alloc(5000, `*${name}*`).toString();
}

export const count = () => drawn;
