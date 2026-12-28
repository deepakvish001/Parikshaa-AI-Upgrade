/**
 * Tells how many reports are newer than the one with this id: now, and then four times a second.
 * Gives a function that stops it.
 */
export function watchWire(newestId: string, tell: (count: number) => void): () => void {
  let stopped = false;
  async function look() {
    const answer = await fetch(`/api/wire/bell?after=${newestId}`).catch(() => null);
    if (stopped) return;
    if (answer?.ok) tell((await answer.json()).count);
    if (!stopped) setTimeout(look, 250);
  }
  void look();
  return () => {
    stopped = true;
  };
}
