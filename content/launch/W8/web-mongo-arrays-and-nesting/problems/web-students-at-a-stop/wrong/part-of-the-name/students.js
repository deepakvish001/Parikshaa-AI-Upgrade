// `students` is the collection. One document looks like this:
//
//   { _id: 12, name: "Kavya Patil", cls: "7B",
//     home: { village: "Rampur", stop: "Peepal Chowk", km: 4 } }

/** All the students who get on the bus at `stop`: a promise of a list of documents. */
export async function studentsAt(students, stop) {
  return students.find({ "home.stop": new RegExp(stop) }).toArray();
}
