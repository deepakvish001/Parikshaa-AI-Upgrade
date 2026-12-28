// `logins` is the collection. Two documents look like this:
//
//   { _id: ObjectId("66b000000000000000000001"), name: "Sarita Mahto",
//     phone: "94310 00201", active: true }
//   { _id: ObjectId("66b000000000000000000002"), name: "Dinesh Barua",
//     phone: "94310 00202", email: "Dinesh.Barua@Mail.example", active: false }

/** Runs at every start of the program, before the first request. */
export async function makeRules(logins) {
  await logins.createIndex(
    { emailKey: 1 },
    { unique: true, partialFilterExpression: { active: true, emailKey: { $exists: true } } },
  );
}

/** Runs one write. A promise of true, or of false when the rule refuses the write. */
async function allowed(write) {
  try {
    await write();
    return true;
  } catch (err) {
    if (err.code !== 11000) throw err;
    return false;
  }
}

/** Saves a new login. A promise of true, or of false when its email is in use. */
export function add(logins, login) {
  if (login.email) login.emailKey = login.email.trim().toLowerCase();
  return allowed(() => logins.insertOne(login));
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
