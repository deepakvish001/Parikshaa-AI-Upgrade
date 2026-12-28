// `students` is the collection. One document looks like this:
//
//   { _id: 5, name: "Gurpreet Sandhu", clubs: ["Kho-kho", "Chess", "Drama"] }
//
// `clubs` is always there. Each function gives a promise of a list of documents.

/** The students who are in `club`. */
export async function inClub(students, club) {
  return students.find({ "clubs.0": club }).toArray();
}

/** The students who are in every one of `clubs`, a list of names. */
export async function inAllOf(students, clubs) {
  return students.find({ clubs: { $all: clubs } }).toArray();
}

/** The students who are in exactly `n` clubs. */
export async function inHowMany(students, n) {
  return students.find({ clubs: { $size: n } }).toArray();
}
