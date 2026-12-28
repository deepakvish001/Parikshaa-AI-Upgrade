// The one printer of the print room. It takes the prints in the order they came.
const prints = [];
const certificates = [];
const LONGEST_NAME = 40;

// Puts a certificate in the queue and comes back at once with the new print:
// { id, name, event, state: "waiting", certificateId: null, problem: null }
export function addPrint({ name, event }) {
  const print = { id: prints.length + 1, name, event, state: "waiting", certificateId: null, problem: null };
  prints.push(print);
  return print;
}

// The print with this id (a number) as it is now, or undefined. Its state is
// "waiting", "printed" (certificateId is a number now) or "failed" (problem is a text now).
export function findPrint(id) {
  return prints.find((print) => print.id === id);
}

// The certificate with this id (a number), { id, name, event }, or undefined.
export function findCertificate(id) {
  return certificates.find((certificate) => certificate.id === id);
}

// The printer does the print that has waited longest.
export function turn() {
  const print = prints.find((one) => one.state === "waiting");
  if (print === undefined) return;
  if (print.name.length > LONGEST_NAME) {
    print.state = "failed";
    print.problem = "The name is too long for the paper";
    return;
  }
  const certificate = { id: certificates.length + 1, name: print.name, event: print.event };
  certificates.push(certificate);
  print.state = "printed";
  print.certificateId = certificate.id;
}
