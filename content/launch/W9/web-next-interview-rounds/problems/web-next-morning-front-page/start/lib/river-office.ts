const shared = globalThis as typeof globalThis & { riverOffice?: { asked: number } };
const office = (shared.riverOffice ??= { asked: 0 });

/** The river office measures anew for each question, and that takes its time. */
export async function askRiverOffice(): Promise<string> {
  office.asked += 1;
  await new Promise((done) => setTimeout(done, 300));
  return "2.4 m at the ghat, falling";
}

/** How often the office was asked since the server started. */
export const riverAsked = () => office.asked;
