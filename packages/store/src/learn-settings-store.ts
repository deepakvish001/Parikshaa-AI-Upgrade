import type { OrgId } from "@parikshaa/core";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's settings (migration 0097, TUF-PARITY-PLAN §4 TP0 lane D): one stored setting per organisation, as JSON in
 * the shape of @parikshaa/core `LearnConfig`. The store keeps what it is given; the API checks a setting before
 * saving it (learnConfigProblems) and reads any stored one through normalizeLearnConfig.
 *
 * Read in any scope of the organisation (every learner's Learn reads it, signed in or not); written in the staff
 * scope only (row-level security refuses a learner's write).
 */

export interface StoredLearnSettings {
  readonly config: unknown;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

/** A save that named a version the stored setting no longer has: someone else saved in between. */
export class LearnSettingsChanged extends Error {
  constructor(readonly current: number) {
    super("These settings were changed by someone else; reload them and save again");
  }
}

interface Row {
  readonly config: unknown;
  readonly version: number;
  readonly updated_by: string;
  readonly updated_at: string | Date;
}

const toStored = (r: Row): StoredLearnSettings => ({
  config: typeof r.config === "string" ? (JSON.parse(r.config) as unknown) : r.config,
  version: r.version,
  updatedBy: r.updated_by,
  updatedAt: new Date(r.updated_at).toISOString(),
});

export class LearnSettingsStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  #scoped<T>(scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return this.#sql.transaction(fn, {
      "parikshaa.org_id": scope.orgId,
      "parikshaa.actor": scope.actor,
      "parikshaa.attempt_id": "",
      "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
    });
  }

  /** The organisation's stored setting; null when none was ever saved (the default applies). */
  async get(scope: PracticeScope): Promise<StoredLearnSettings | null> {
    const rows = await this.#scoped(scope, (tx) => tx.query<Row>(`SELECT config, version, updated_by, updated_at FROM learn_settings WHERE org_id = $1`, [scope.orgId]));
    return rows[0] === undefined ? null : toStored(rows[0]);
  }

  /**
   * Saves the setting, in the staff scope. `expected`: the version the editor read (0 for none saved yet); another
   * gives LearnSettingsChanged and saves nothing. Left out, the save is unconditional.
   *
   * `FOR UPDATE` locks nothing while no row exists, so the upsert checks the version again itself: two first saves
   * that both read 0 race on the insert, and the one that loses finds version 1 in the `DO UPDATE`'s condition,
   * changes nothing and returns no row, which is LearnSettingsChanged rather than a silent version 2.
   */
  async save(orgId: OrgId, config: unknown, by: string, expected?: number): Promise<StoredLearnSettings> {
    const scope: PracticeScope = { orgId, actor: "staff" };
    return this.#scoped(scope, async (tx) => {
      const versionNow = async () => (await tx.query<{ version: number }>(`SELECT version FROM learn_settings WHERE org_id = $1 FOR UPDATE`, [orgId]))[0]?.version ?? 0;
      const current = await versionNow();
      if (expected !== undefined && expected !== current) throw new LearnSettingsChanged(current);
      const rows = await tx.query<Row>(
        `INSERT INTO learn_settings (org_id, config, version, updated_by) VALUES ($1, $2::jsonb, 1, $3)
         ON CONFLICT (org_id) DO UPDATE SET config = EXCLUDED.config, version = learn_settings.version + 1, updated_by = EXCLUDED.updated_by, updated_at = now()
         WHERE $4::int IS NULL OR learn_settings.version = $4::int
         RETURNING config, version, updated_by, updated_at`,
        [orgId, JSON.stringify(config), by, expected ?? null],
      );
      if (rows[0] === undefined) throw new LearnSettingsChanged(await versionNow());
      return toStored(rows[0]);
    });
  }
}
