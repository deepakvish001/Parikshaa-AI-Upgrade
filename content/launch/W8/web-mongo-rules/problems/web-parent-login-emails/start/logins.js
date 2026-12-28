// `logins` is the collection. Two documents look like this:
//
//   { _id: ObjectId("66b000000000000000000001"), name: "Sarita Mahto",
//     phone: "94310 00201", active: true }
//   { _id: ObjectId("66b000000000000000000002"), name: "Dinesh Barua",
//     phone: "94310 00202", email: "Dinesh.Barua@Mail.example", active: false }

/** Runs at every start of the program, before the first request. */
export async function makeRules(logins) {
}

/** Saves a new login. A promise of true, or of false when its email is in use. */
export async function add(logins, login) {
  await logins.insertOne(login);
  return true;
}

/** Closes the login with this `_id`. A promise of true. */
export async function close(logins, _id) {
  await logins.updateOne({ _id }, { $set: { active: false } });
  return true;
}

/** Opens a closed login again. A promise of true, or of false when its email is in use. */
export async function open(logins, _id) {
  await logins.updateOne({ _id }, { $set: { active: true } });
  return true;
}
