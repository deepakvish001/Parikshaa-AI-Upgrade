export function look(photo) {
  const kind = photo.name.split(".").at(-1);
  return { kind, size: photo.data.length, start: photo.data.slice(0, 4) };
}

export function packCaption(text) {
  return text;
}
