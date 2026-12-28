interface Counter {
  asked: number;
  running: number;
  mostAtOnce: number;
}

const shared = globalThis as typeof globalThis & { townOffice?: Counter };
const counter = (shared.townOffice ??= { asked: 0, running: 0, mostAtOnce: 0 });

/** The town office is in another building: each answer takes 150 ms. */
async function ask(answer: string): Promise<string> {
  counter.asked += 1;
  counter.running += 1;
  counter.mostAtOnce = Math.max(counter.mostAtOnce, counter.running);
  await new Promise((done) => setTimeout(done, 150));
  counter.running -= 1;
  return answer;
}

export const getRiverLevel = () => ask("2.4 m, falling");
export const getPowerCuts = () => ask("None planned today");
export const getBuses = () => ask("Every 20 minutes until 9 pm");
export const getDoctorOnDuty = () => ask("Dr. Naik, town clinic");

const water: Record<string, string> = { ghat: "6 to 8 am", "station-road": "5 to 7 am", "mill-colony": "6 to 9 am", "old-bazaar": "7 to 8 am", tekdi: "By tanker at 10 am" };
const lights: Record<string, string> = { ghat: "2 being mended", "station-road": "All working", "mill-colony": "1 being mended", "old-bazaar": "All working", tekdi: "3 being mended" };
const officers: Record<string, string> = { ghat: "Smt. Kamble", "station-road": "Shri Pathan", "mill-colony": "Smt. D'Souza", "old-bazaar": "Shri Gupte", tekdi: "Smt. Pawar" };

export const getWaterHours = (ward: string) => ask(water[ward]);
export const getStreetLights = (ward: string) => ask(lights[ward]);
export const getWardOfficer = (ward: string) => ask(officers[ward]);

/** What the office has counted since the server started. */
export const officeCount = () => ({ asked: counter.asked, mostAtOnce: counter.mostAtOnce });
