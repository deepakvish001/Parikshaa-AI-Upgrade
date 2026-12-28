import "server-only";

export type Cloth = {
  id: string;
  name: string;
  place: string;
  perMetre: number;
  weaver: string;
  // For the fair's office only: it must never reach a buyer's browser.
  phone: string;
};

const cloths: Cloth[] = [
  { id: "ilkal", name: "Ilkal cotton", place: "Karnataka", perMetre: 390, weaver: "Basavva Hadimani", phone: "98000 00001" },
  { id: "kota", name: "Kota doria", place: "Rajasthan", perMetre: 620, weaver: "Naseem Ansari", phone: "98000 00002" },
  { id: "maheshwari", name: "Maheshwari check", place: "Madhya Pradesh", perMetre: 780, weaver: "Rekha Malviya", phone: "98000 00003" },
  { id: "sambalpuri", name: "Sambalpuri bandha", place: "Odisha", perMetre: 940, weaver: "Surendra Meher", phone: "98000 00004" },
  { id: "venkatagiri", name: "Venkatagiri zari", place: "Andhra Pradesh", perMetre: 1150, weaver: "Padma Kolla", phone: "98000 00005" },
  { id: "bhagalpuri", name: "Bhagalpuri silk", place: "Bihar", perMetre: 1480, weaver: "Imran Momin", phone: "98000 00006" },
  { id: "muga", name: "Muga silk", place: "Assam", perMetre: 3250, weaver: "Junmoni Kalita", phone: "98000 00007" },
  { id: "kanchipuram", name: "Kanchipuram silk", place: "Tamil Nadu", perMetre: 4600, weaver: "Selvi Arumugam", phone: "98000 00008" },
];

export async function getCloths(): Promise<Cloth[]> {
  return cloths;
}
