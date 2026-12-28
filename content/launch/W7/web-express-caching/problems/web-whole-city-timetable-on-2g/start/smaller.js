// Sends one answer. type is its Content-Type; body is a text, or a Buffer for a photo.
export async function sendSmaller(req, res, { type, body }) {
  res.set("Content-Type", type);
  res.send(body);
}
