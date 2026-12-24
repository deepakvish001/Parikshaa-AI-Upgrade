import type { CodeFolder, IdeLanguage, OrgId, SavedFile, SavedFileFull } from "@parikshaa/core";
import { TOOLS_LIMITS } from "@parikshaa/core";
import { ToolsChanged, ToolsTaken } from "./learn-aptitude-store.js";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The IDE and saved code (TP7): its tables (migration 0108). Lane G's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * the learner's own scope: nobody else's code is ever read here, staff's reading included.
 */

/** The learner has as many files or folders as one may keep. */
export class SavedCodeFull extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SavedCodeFull";
  }
}

export interface FileDraft {
  readonly folderId: string | null;
  readonly title: string;
  readonly language: IdeLanguage;
  readonly source: string;
  readonly input: string;
}

interface FileRow {
  id: string; folder_id: string | null; title: string; language: IdeLanguage; bytes: number; version: number; updated_at: string | Date;
}
const FILE = `id, folder_id, title, language, bytes, version, updated_at`;
const toFile = (r: FileRow): SavedFile => ({ id: r.id, folderId: r.folder_id, title: r.title, language: r.language, bytes: r.bytes, version: r.version, updatedAt: new Date(r.updated_at).toISOString() });
const toFull = (r: FileRow & { source: string; input: string }): SavedFileFull => ({ ...toFile(r), source: r.source, input: r.input });

export class LearnIdeStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** One learner's writes one after the other, so a limit holds when two are sent together. */
  #own<T>(orgId: OrgId, learnerId: string, fn: (tx: SqlExecutor) => Promise<T>, lock = false): Promise<T> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      if (lock) await tx.query(`SELECT pg_advisory_xact_lock(hashtextextended($1, 108))`, [`${orgId}/${learnerId}`]);
      return fn(tx);
    });
  }

  /** Every folder with its count, and every file without its source, newest first. */
  async list(orgId: OrgId, learnerId: string): Promise<{ readonly folders: readonly CodeFolder[]; readonly files: readonly SavedFile[] }> {
    return this.#own(orgId, learnerId, async (tx) => {
      const folders = await tx.query<{ id: string; name: string; files: string }>(
        `SELECT f.id, f.name, (SELECT count(*) FROM learn_saved_code c WHERE c.org_id = f.org_id AND c.learner_id = f.learner_id AND c.folder_id = f.id) AS files
           FROM learn_code_folders f WHERE f.org_id = $1 AND f.learner_id = $2 ORDER BY lower(f.name)`,
        [orgId, learnerId],
      );
      const files = await tx.query<FileRow>(`SELECT ${FILE} FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2 ORDER BY updated_at DESC, id`, [orgId, learnerId]);
      return { folders: folders.map((f) => ({ id: f.id, name: f.name, files: Number(f.files) })), files: files.map(toFile) };
    });
  }

  async file(orgId: OrgId, learnerId: string, id: string): Promise<SavedFileFull | null> {
    const [row] = await this.#own(orgId, learnerId, (tx) => tx.query<FileRow & { source: string; input: string }>(`SELECT ${FILE}, source, input FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]));
    return row === undefined ? null : toFull(row);
  }

  async #folder(tx: SqlExecutor, orgId: OrgId, learnerId: string, folderId: string | null): Promise<void> {
    if (folderId === null) return;
    const [found] = await tx.query(`SELECT 1 FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, folderId]);
    if (found === undefined) throw new ToolsTaken("That folder is not there any more");
  }

  /** A new file under the browser's own id: the same save sent again answers the file it made. */
  async addFile(orgId: OrgId, learnerId: string, id: string, draft: FileDraft): Promise<{ readonly file: SavedFile; readonly made: boolean }> {
    return this.#own(orgId, learnerId, async (tx) => {
      const [had] = await tx.query<FileRow>(`SELECT ${FILE} FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]);
      if (had !== undefined) return { file: toFile(had), made: false };
      const [count] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      if (Number(count!.n) >= TOOLS_LIMITS.files) throw new SavedCodeFull(`You can keep ${TOOLS_LIMITS.files} files: delete one you no longer need`);
      await this.#folder(tx, orgId, learnerId, draft.folderId);
      const [row] = await tx.query<FileRow>(
        `INSERT INTO learn_saved_code (org_id, id, learner_id, folder_id, title, language, source, input) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${FILE}`,
        [orgId, id, learnerId, draft.folderId, draft.title, draft.language, draft.source, draft.input],
      );
      return { file: toFile(row!), made: true };
    }, true);
  }

  /** Change what is given of a file; null when it is not there. */
  async changeFile(orgId: OrgId, learnerId: string, id: string, change: Partial<FileDraft>, expected: number): Promise<SavedFile | null> {
    return this.#own(orgId, learnerId, async (tx) => {
      const [was] = await tx.query<{ version: number }>(`SELECT version FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2 AND id = $3 FOR UPDATE`, [orgId, learnerId, id]);
      if (was === undefined) return null;
      if (was.version !== expected) throw new ToolsChanged(was.version);
      if (change.folderId !== undefined) await this.#folder(tx, orgId, learnerId, change.folderId);
      const [row] = await tx.query<FileRow>(
        `UPDATE learn_saved_code SET folder_id = CASE WHEN $4 THEN $5 ELSE folder_id END, title = coalesce($6, title), language = coalesce($7, language), source = coalesce($8, source),
           input = coalesce($9, input), version = version + 1, updated_at = now() WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING ${FILE}`,
        [orgId, learnerId, id, change.folderId !== undefined, change.folderId ?? null, change.title ?? null, change.language ?? null, change.source ?? null, change.input ?? null],
      );
      return toFile(row!);
    }, true);
  }

  async removeFile(orgId: OrgId, learnerId: string, id: string): Promise<void> {
    await this.#own(orgId, learnerId, (tx) => tx.query(`DELETE FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]));
  }

  /** A folder by its name: one there already (in any letter case) is answered as it is. */
  async addFolder(orgId: OrgId, learnerId: string, name: string): Promise<CodeFolder> {
    return this.#own(orgId, learnerId, async (tx) => {
      const [had] = await tx.query<{ id: string; name: string; files: string }>(
        `SELECT f.id, f.name, (SELECT count(*) FROM learn_saved_code c WHERE c.org_id = f.org_id AND c.learner_id = f.learner_id AND c.folder_id = f.id) AS files
           FROM learn_code_folders f WHERE f.org_id = $1 AND f.learner_id = $2 AND lower(f.name) = lower($3)`,
        [orgId, learnerId, name],
      );
      if (had !== undefined) return { id: had.id, name: had.name, files: Number(had.files) };
      const [count] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      if (Number(count!.n) >= TOOLS_LIMITS.folders) throw new SavedCodeFull(`You can keep ${TOOLS_LIMITS.folders} folders`);
      const id = this.#newId();
      await tx.query(`INSERT INTO learn_code_folders (org_id, id, learner_id, name) VALUES ($1, $2, $3, $4)`, [orgId, id, learnerId, name]);
      return { id, name, files: 0 };
    }, true);
  }

  async renameFolder(orgId: OrgId, learnerId: string, id: string, name: string): Promise<boolean> {
    return this.#own(orgId, learnerId, async (tx) => {
      const [other] = await tx.query(`SELECT 1 FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2 AND lower(name) = lower($3) AND id <> $4`, [orgId, learnerId, name, id]);
      if (other !== undefined) throw new ToolsTaken("You have a folder with that name");
      return (await tx.query(`UPDATE learn_code_folders SET name = $4 WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING id`, [orgId, learnerId, id, name])).length > 0;
    }, true);
  }

  /** The folder goes; its files stay, in no folder. */
  async removeFolder(orgId: OrgId, learnerId: string, id: string): Promise<void> {
    await this.#own(orgId, learnerId, async (tx) => {
      await tx.query(`UPDATE learn_saved_code SET folder_id = NULL WHERE org_id = $1 AND learner_id = $2 AND folder_id = $3`, [orgId, learnerId, id]);
      await tx.query(`DELETE FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]);
    }, true);
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_IDE_DATA: LearnerDataPart = {
  key: "ide",
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`DELETE FROM learn_saved_code WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const files = await tx.query(
      `SELECT c.title, f.name AS folder, c.language, c.source, c.input, c.created_at, c.updated_at FROM learn_saved_code c
         LEFT JOIN learn_code_folders f ON f.org_id = c.org_id AND f.learner_id = c.learner_id AND f.id = c.folder_id
        WHERE c.org_id = $1 AND c.learner_id = $2 ORDER BY c.created_at, c.id`,
      [orgId, learnerId],
    );
    const folders = await tx.query<{ name: string }>(`SELECT name FROM learn_code_folders WHERE org_id = $1 AND learner_id = $2 ORDER BY lower(name)`, [orgId, learnerId]);
    return files.length === 0 && folders.length === 0 ? null : { files, folders: folders.map((f) => f.name) };
  },
};
