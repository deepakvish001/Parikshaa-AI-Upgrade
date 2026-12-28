// The routes and the complaints. You cannot change this file.
const routes = [
  { no: "12A", from: "Central Bus Stand", to: "Pathardi Phata" },
  { no: "Ring Road", from: "Dwarka Circle", to: "Dwarka Circle" },
  { no: "C/12", from: "Nashik Road Station", to: "Panchavati" },
];
const complaints = [];

export const allRoutes = () => routes;
export const findRoute = (no) => routes.find((route) => route.no === no);

export function addComplaint(route, text) {
  const complaint = { id: complaints.length + 1, route, text };
  complaints.push(complaint);
  return complaint;
}
