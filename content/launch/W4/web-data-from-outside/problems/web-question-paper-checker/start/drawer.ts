const texts: Record<string, string> = {
  "Class 6 Maths": `{"title": "Maths, class 6", "sections": [
    {"name": "Section A", "questions": [
      {"text": "Write 3/4 with 12 below the line.", "marks": 2},
      {"text": "How many metres are 2.5 km?", "marks": 1}]},
    {"name": "Section B", "questions": [
      {"text": "A bus takes 48 children. How many buses for 200?", "marks": 5}]}]}`,
  "Class 7 Science": `{"title": "Science, class 7", "sections": [
    {"name": "Section A", "questions": [
      {"text": "Why do leaves look green?", "marks": 3}]},
    {"name": "Section B", "questions": [
      {"text": "Draw the water cycle.", "marks": "5"}]}]}`,
  "Class 8 History": `{"title": "History, class 8", "sections": [
    {"name": "Section A", "quest`,
};

/** Takes a paper's text out of the drawer. It throws when it cannot. */
export function readPaper(name: string): string {
  const text = texts[name];
  if (text !== undefined) return text;
  if (name === "Class 9 English") throw new Error("the drawer is locked");
  // An old part of the drawer throws whatever it likes.
  throw null;
}
