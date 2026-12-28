import { readFileSync } from "node:fs";

const { rounds, connections } = JSON.parse(readFileSync("connections.json", "utf8"));

export function findConnection({ consumerNo, phone }) {
  return connections.find((connection) => Number(connection.consumerNo) === Number(consumerNo) && connection.phone === phone);
}

export const roundOf = (area) => rounds[area];
