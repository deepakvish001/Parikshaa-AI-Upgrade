// This stands for the network, so that nothing really goes out. A small part of it is not the internet
// at all: cabinet.internal is a machine in our own building that only our server can reach.
const redirect = (location) => ({ status: 302, headers: { location }, body: "" });
const file = (body) => ({ status: 200, headers: {}, body });

const PAGES = {
  "https://files.lab.example/r/blood.txt": file("Asha: haemoglobin 13.1"),
  "https://files.lab.example/r/sugar.txt": file("Ravi: sugar 96"),
  "https://archive.lab.example/2026/knee.txt": file("Ravi: left knee, no break"),
  "https://files.lab.example/new/blood.txt": redirect("/r/blood.txt"),
  "https://files.lab.example/new/knee.txt": redirect("https://archive.lab.example/2026/knee.txt"),
  "https://files.lab.example/walk/4": redirect("https://files.lab.example/walk/3"),
  "https://files.lab.example/walk/3": redirect("/walk/2"),
  "https://files.lab.example/walk/2": redirect("1"),
  "https://files.lab.example/walk/1": redirect("/r/sugar.txt"),
  "https://files.lab.example/new/keys.txt": redirect("http://cabinet.internal/keys"),
  "https://files.lab.example/new/stairs": redirect("https://archive.lab.example/stairs"),
  "https://archive.lab.example/stairs": redirect("https://cabinet.internal/keys"),
  "https://files.lab.example/new/plain.txt": redirect("http://files.lab.example/r/blood.txt"),
  "https://files.lab.example/new/nowhere": { status: 302, headers: {}, body: "" },
  "https://files.lab.example/r/late.txt": { status: 503, headers: {}, body: "Please come later" },
  "http://files.lab.example/r/blood.txt": file("Asha: haemoglobin 13.1"),
  "http://cabinet.internal/keys": file("Medicine cabinet: left, left, right"),
  "https://cabinet.internal/keys": file("Medicine cabinet: left, left, right"),
};

export const asked = []; // every address that was asked, for the checks

/** Asks one address (a text or a URL) and gives { status, headers, body }. Follows no redirect. */
export async function get(url) {
  const { href, hostname } = new URL(url);
  asked.push(href);
  await new Promise((done) => setTimeout(done, 15));
  if (hostname === "archive.lab.example" && href.endsWith("/asleep")) throw new Error("Nobody answers");
  return PAGES[href] ?? { status: 404, headers: {}, body: "Not found" };
}
