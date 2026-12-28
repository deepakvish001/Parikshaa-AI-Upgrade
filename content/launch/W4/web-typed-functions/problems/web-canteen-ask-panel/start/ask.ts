// One answer type for both ways to call: main.ts cannot know which of the three it gets.
export function ask(question: string, choices?: readonly string[]): Promise<boolean | string | null> {
  return Promise.resolve(null);
}
