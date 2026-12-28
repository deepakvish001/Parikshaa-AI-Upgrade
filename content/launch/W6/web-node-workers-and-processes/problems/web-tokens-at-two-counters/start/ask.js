// Runs in each counter's process. question: { want: "token", name } or { want: "list" }.
export async function askOffice(question) {
  return { error: `Nobody knows ${question.want}` };
}
