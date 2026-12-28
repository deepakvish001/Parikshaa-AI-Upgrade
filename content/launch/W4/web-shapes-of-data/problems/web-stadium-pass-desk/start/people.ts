import type { Pass, PressPass, StaffPass } from "./passes";

type Match = {
  visitor: Pass;
  staff: StaffPass;
  press: PressPass;
  /** One person who came with two passes. */
  two: { staff: StaffPass; press: PressPass };
};

export const saturday: Match = {
  visitor: { name: "Anjali Rao", gate: "North" },
  staff: { name: "Farid Sheikh", gate: "South", duty: "drinks cart" },
  press: { name: "Nandini Das", gate: "River", paper: "Dainik Tara" },
  two: {
    staff: { name: "Vikram Solanki", gate: "North", duty: "scoreboard" },
    press: { name: "Vikram Solanki", gate: "North", paper: "Nagar Samachar" },
  },
};

export const sunday: Match = {
  visitor: { name: "Peter Kujur", gate: "River" },
  staff: { name: "Sushila Pawar", gate: "North", duty: "first aid" },
  press: { name: "Zoya Mirza", gate: "South", paper: "Morning Post" },
  two: {
    staff: { name: "Harpreet Gill", gate: "South", duty: "pitch covers" },
    press: { name: "Harpreet Gill", gate: "River", paper: "Khel Patrika" },
  },
};
