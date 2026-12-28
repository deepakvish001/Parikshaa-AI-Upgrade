// `diary` is the collection. One document looks like this:
//
//   { _id: ObjectId("665000000000000000000005"),
//     cls: "7B", subject: "Maths", text: "Sums 4 to 9 on page 31" }

const forParents = ({ _id, cls, subject, text }) => ({ id: _id, cls, subject, text });

/** Answers GET /diary */
export async function diaryPage(diary, req, res) {
  const found = await diary.find().toArray();
  res.json({ items: found.map(forParents), next: null });
}
