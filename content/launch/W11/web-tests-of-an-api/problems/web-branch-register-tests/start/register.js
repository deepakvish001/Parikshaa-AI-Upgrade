import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const byCode = (a, b) => (a.code < b.code ? -1 : 1);

async function readBranches(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function openRegister(folder) {
  await mkdir(folder, { recursive: true });
  const file = join(folder, "branches.json");
  let branches = await readBranches(file);

  const save = () => writeFile(file, `${JSON.stringify(branches, null, 2)}\n`);

  return {
    list() {
      return branches.toSorted(byCode);
    },

    find(code) {
      return branches.find((branch) => branch.code === code);
    },

    async add(branch) {
      if (this.find(branch.code)) return false;
      branches = [...branches, branch];
      await save();
      return true;
    },

    async remove(code) {
      if (!this.find(code)) return false;
      branches = branches.filter((branch) => branch.code !== code);
      await save();
      return true;
    },
  };
}
