import { save } from "./disk.js";
import { add } from "./listings.js";

// The first version: it reads the form, and then believes all of it.
export default async function takeForm(req, res) {
  const form = await new Response(req.body, { headers: { "Content-Type": req.get("content-type") ?? "" } }).formData();
  const cover = form.get("cover");
  const bytes = Buffer.from(await cover.arrayBuffer());

  await save(cover.name, bytes);
  const listing = await add({ title: form.get("title"), price: form.get("price"), cover: { file: cover.name }, back: null });
  res.status(201).json(listing);
}
