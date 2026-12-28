// The office's side of the page. It answers after 40 ms and counts every list it sends.
let students = [
  { roll: 101, name: "Asha Kulkarni", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 102, name: "Yusuf Khan", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 103, name: "Kabir Shaikh", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 104, name: "Neha Pawar", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 105, name: "Daniel D'Souza", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 106, name: "Gauri Deshmukh", branch: "Gandhi Chowk", batch: "Morning" },
  { roll: 151, name: "Omkar Jadhav", branch: "Station Road", batch: "Morning" },
  { roll: 201, name: "Tanvi More", branch: "Gandhi Chowk", batch: "Evening" },
  { roll: 202, name: "Riya Patil", branch: "Gandhi Chowk", batch: "Evening" },
  { roll: 203, name: "Harpreet Singh", branch: "Gandhi Chowk", batch: "Evening" },
  { roll: 204, name: "Riya Patil", branch: "Gandhi Chowk", batch: "Evening" },
  { roll: 205, name: "Arjun Nair", branch: "Gandhi Chowk", batch: "Evening" },
  { roll: 251, name: "Zoya Mirza", branch: "Station Road", batch: "Evening" },
  { roll: 301, name: "Vikram Rao", branch: "Gandhi Chowk", batch: "Sunday" },
  { roll: 302, name: "Fatima Ansari", branch: "Gandhi Chowk", batch: "Sunday" },
  { roll: 303, name: "Ishaan Gupta", branch: "Gandhi Chowk", batch: "Sunday" },
];

let sent = 0;
const watchers = new Set();
const after40ms = (work) => new Promise((resolve) => setTimeout(() => resolve(work()), 40));

export function askRollCall({ branch, batch }) {
  sent += 1;
  for (const tell of watchers) tell();
  return after40ms(() => students.filter((s) => s.branch === branch && s.batch === batch).map(({ roll, name }) => ({ roll, name })));
}

export function takeOff(roll) {
  return after40ms(() => {
    students = students.filter((s) => s.roll !== roll);
  });
}

export const listsSent = () => sent;

export function watchOffice(tell) {
  watchers.add(tell);
  return () => watchers.delete(tell);
}
