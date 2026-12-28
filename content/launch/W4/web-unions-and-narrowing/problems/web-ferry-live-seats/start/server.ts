export interface Ferry {
  time: string;
  seats: number;
}

interface Answer {
  after: number;
  /** Missing when the jetty does not answer. */
  ferries?: Ferry[];
}

const answers: Record<string, Answer> = {
  "Kanak Ghat": {
    after: 1800,
    ferries: [
      { time: "06:30", seats: 12 },
      { time: "09:00", seats: 0 },
      { time: "17:45", seats: 5 },
    ],
  },
  "Rampur Ghat": { after: 250 },
  "Sona Ghat": { after: 250, ferries: [] },
  "Moti Ghat": {
    after: 250,
    ferries: [
      { time: "07:15", seats: 0 },
      { time: "18:20", seats: 0 },
    ],
  },
};

/** Asks a jetty. The promise fails when nobody answers there. */
export function askJetty(jetty: string): Promise<Ferry[]> {
  const answer = answers[jetty];
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (answer?.ferries) resolve(answer.ferries);
      else reject(new Error("No answer"));
    }, answer?.after ?? 250);
  });
}
