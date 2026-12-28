import { ObjectId } from "mongodb";

// `diary` is the collection. One document looks like this:
//
//   { _id: ObjectId("665000000000000000000005"),
//     cls: "7B", subject: "Maths", text: "Sums 4 to 9 on page 31" }

const forParents = ({ _id, cls, subject, text }) => ({ id: _id, cls, subject, text });

/** Answers GET /diary */
export async function diaryPage(diary, req, res) {
  const { cls, subject, after, limit = "10" } = req.query;
  const refuse = (error) => res.status(400).json({ error });

  if ([cls, subject, after, limit].some(Array.isArray)) return refuse("Give each part only once");
  const size = Number(limit);
  if (!Number.isInteger(size) || size < 1 || size > 20) return refuse("limit is a whole number from 1 to 20");
  if (after !== undefined && !ObjectId.isValid(after)) return refuse("after is not the id of an entry");

  const filter = {};
  if (cls !== undefined) filter.cls = cls;
  if (subject !== undefined) filter.subject = subject;
  if (after !== undefined) filter._id = { $lt: new ObjectId(after) };

  // One more than the page needs: if it comes, there is a next page.
  const found = await diary.find(filter).sort({ _id: -1 }).limit(size + 1).toArray();
  const items = found.slice(0, size).map(forParents);
  res.json({ items, next: found.length > size ? items.at(-1).id : null });
}
