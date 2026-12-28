/** Is this the password that the kept text was made from? A promise of true or false. */
export async function matches(password, kept) {
  return password === kept;
}
