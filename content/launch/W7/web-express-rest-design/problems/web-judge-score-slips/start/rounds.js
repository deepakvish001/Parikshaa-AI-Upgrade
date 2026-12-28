// A round is one athlete's turn. Its slips are the scores that judges have handed in.
const rounds = [
  { id: "mk-1", event: "mallakhamb", athlete: "Omkar Jadhav", max: 10 },
  { id: "mk-2", event: "mallakhamb", athlete: "Farhan Tamboli", max: 10 },
  { id: "yg-1", event: "yogasana", athlete: "Ishani Dutta", max: 20 },
];

const slips = [];

// The round, or undefined.
export function findRound(id) {
  return rounds.find((round) => round.id === id);
}

export function slipsOf(roundId) {
  return slips.filter((slip) => slip.round === roundId);
}

// Saves a slip as it is: { round, judge, score }. It checks nothing.
export function addSlip(slip) {
  slips.push(slip);
}
