/** Meera's side: one line for each guest. The phone may not be noted. */
export interface Guest {
  name: string;
  phone: string | undefined;
}

/** Joseph's side: one line for each family. */
export interface Family {
  name: string;
  /** Empty when nobody asked. */
  village: string;
  /** 0 while nobody of the family has said yes. */
  count: number;
}

/** The two were written by two people. No field says which one it is. */
export type Entry = Guest | Family;

export interface Evening {
  guests: Guest[];
  families: Family[];
}

export const evenings: Record<string, Evening> = {
  haldi: {
    guests: [
      { name: "Zoya Khan", phone: "55510 20011" },
      { name: "Asha Menon", phone: "55510 34500" },
    ],
    families: [
      { name: "Pillai family", village: "Karur", count: 5 },
      { name: "Bora family", village: "Dergaon", count: 3 },
    ],
  },
  dinner: {
    guests: [
      { name: "Ravi Nair", phone: undefined },
      { name: "Zoya Khan", phone: "55510 20011" },
      { name: "Gita Rao", phone: "" },
    ],
    families: [
      { name: "Iyer family", village: "", count: 4 },
      { name: "Pillai family", village: "Karur", count: 6 },
      { name: "Das family", village: "Salem", count: 0 },
    ],
  },
};
