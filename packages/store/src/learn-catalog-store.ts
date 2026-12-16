import type { OrgId } from "@parikshaa/core";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's catalog (migration 0099, TUF-PARITY-PLAN §4 TP1; docs/learn/launch/tp1/map-catalog.md): the nodes (hub,
 * roadmap, step, course, sheet, section, subsection), a step's cards and a hand-picked section's items, as rows. The
 * store keeps what it is given; the API checks a node first (@parikshaa/core learn-catalog.ts `catalogNodeProblems`).
 *
 * Seam (S0b): the reads every lane builds on. The console's writes (create, change, publish, reorder, move, cards,
 * items, delete, seed) are lane L1's, in this file, with optimistic versions as learn_settings (0097).
 *
 * In a learner's scope row-level security shows published nodes only; cards and items are read through them.
 */

export interface StoredCatalogNode {
  readonly id: string;
  readonly kind: string;
  readonly parentId: string | null;
  readonly slug: string | null;
  readonly position: number;
  readonly textLanguage: string;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly translations: unknown;
  readonly meta: unknown;
  readonly source: unknown;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

export interface StoredCatalogCard {
  readonly stepId: string;
  readonly position: number;
  readonly targetId: string | null;
  readonly widget: unknown;
}

export interface StoredCatalogItem {
  readonly nodeId: string;
  readonly position: number;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  readonly tier: number | null;
  readonly extras: unknown;
}

export interface StoredCatalog {
  readonly nodes: readonly StoredCatalogNode[];
  readonly cards: readonly StoredCatalogCard[];
  readonly items: readonly StoredCatalogItem[];
}

/** A save that named a version the node no longer has: someone else saved it in between. */
export class CatalogNodeChanged extends Error {
  constructor(readonly current: number) {
    super("This was changed by someone else; reload it and save again");
  }
}

interface NodeRow {
  readonly id: string;
  readonly kind: string;
  readonly parent_id: string | null;
  readonly slug: string | null;
  readonly position: number;
  readonly text_language: string;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly translations: unknown;
  readonly meta: unknown;
  readonly source: unknown;
  readonly published: boolean;
  readonly version: number;
  readonly updated_by: string;
  readonly updated_at: string | Date;
}

const json = (v: unknown): unknown => (typeof v === "string" ? (JSON.parse(v) as unknown) : v);

const toNode = (r: NodeRow): StoredCatalogNode => ({
  id: r.id,
  kind: r.kind,
  parentId: r.parent_id,
  slug: r.slug,
  position: r.position,
  textLanguage: r.text_language,
  title: r.title,
  subtitle: r.subtitle,
  body: r.body,
  translations: json(r.translations),
  meta: json(r.meta),
  source: json(r.source),
  published: r.published,
  version: r.version,
  updatedBy: r.updated_by,
  updatedAt: new Date(r.updated_at).toISOString(),
});

/** In the scope's transaction, as every practice store. */
export function learnScoped<T>(sql: SqlExecutor, scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
  return sql.transaction(fn, {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });
}

export class LearnCatalogStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /**
   * The whole catalog the scope may read, in order (parent, position): staff every row; a learner or a visitor
   * published nodes, and only the cards and items of those (a child of an unpublished node is not reached).
   */
  async tree(scope: PracticeScope): Promise<StoredCatalog> {
    return learnScoped(this.#sql, scope, async (tx) => {
      const nodes = (
        await tx.query<NodeRow>(
          `SELECT id, kind, parent_id, slug, position, text_language, title, subtitle, body, translations, meta, source, published, version, updated_by, updated_at
             FROM learn_catalog_nodes WHERE org_id = $1 ORDER BY parent_id NULLS FIRST, position, id`,
          [scope.orgId],
        )
      ).map(toNode);
      const ids = new Set(nodes.map((n) => n.id));
      const cards = (
        await tx.query<{ step_id: string; position: number; target_id: string | null; widget: unknown }>(
          `SELECT step_id, position, target_id, widget FROM learn_catalog_cards WHERE org_id = $1 ORDER BY step_id, position`,
          [scope.orgId],
        )
      )
        .filter((c) => ids.has(c.step_id) && (c.target_id === null || ids.has(c.target_id)))
        .map((c) => ({ stepId: c.step_id, position: c.position, targetId: c.target_id, widget: json(c.widget) }));
      const items = (
        await tx.query<{ node_id: string; position: number; problem_id: string | null; lesson_id: string | null; tier: number | null; extras: unknown }>(
          `SELECT node_id, position, problem_id, lesson_id, tier, extras FROM learn_catalog_items WHERE org_id = $1 ORDER BY node_id, position`,
          [scope.orgId],
        )
      )
        .filter((i) => ids.has(i.node_id))
        .map((i) => ({ nodeId: i.node_id, position: i.position, problemId: i.problem_id, lessonId: i.lesson_id, tier: i.tier, extras: json(i.extras) }));
      return { nodes, cards, items };
    });
  }

  /** Whether the organisation has any catalog rows (none: Learn serves the built-in catalog). Staff scope. */
  async hasRows(orgId: OrgId): Promise<boolean> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) => tx.query<{ any: boolean }>(`SELECT EXISTS (SELECT 1 FROM learn_catalog_nodes WHERE org_id = $1) AS any`, [orgId]));
    return rows[0]?.any === true;
  }

  // ---- TP1 L1 ----
  // ---- end L1 ----
}
