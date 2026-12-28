import type { OrgId } from "@parikshaa/core";
import { practiceStaff as practiceStaffScope, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's catalog (migration 0099, TUF-PARITY-PLAN §4 TP1; docs/learn/launch/tp1/map-catalog.md): the nodes (hub,
 * roadmap, step, course, sheet, section, subsection), a step's cards and a hand-picked section's items, as rows. The
 * store keeps what it is given; the API checks a node first (@parikshaa/core learn-catalog.ts `catalogNodeProblems`).
 *
 * The console writes it node by node: make, change, publish, reorder, move, cards, items, delete, and the copy of the
 * built-in catalog. A write carries the version it read, as learn_settings (0097); a reorder carries its parent's.
 * Nothing here ever writes prep_tracks, prep_modules or prep_items: a course points at a track by slug and at its
 * stages and modules by curriculum slugs, so a content publish that re-saves a track (content-uploads.ts #place,
 * #order, saveTracks; prep-store.ts saveTrack re-makes every module and item) leaves the catalog as it is.
 *
 * In a learner's scope row-level security shows published nodes only, and the store keeps those whose parents are
 * published too; cards and items are read through them.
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

/**
 * SQL: a practice problem (`p` the row's alias) Learn counts as a problem: a code problem. An MCQ or a numeric
 * question is a quiz, never a problem (owner, 17 Dec 2026), wherever Learn says how many problems there are. The
 * kind is the row's own column (migration 0107): the question, with its tests, is not read for it.
 */
export const CODE_PROBLEM_SQL = (p: string): string => `${p}.question_kind = 'code'`;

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
      const ids = new Set(scope.actor === "staff" ? nodes.map((n) => n.id) : reachable(nodes));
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
      return { nodes: nodes.filter((n) => ids.has(n.id)), cards, items };
    });
  }

  /** Whether the organisation has any catalog rows (none: Learn serves the built-in catalog). Staff scope. */
  async hasRows(orgId: OrgId): Promise<boolean> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) => tx.query<{ any: boolean }>(`SELECT EXISTS (SELECT 1 FROM learn_catalog_nodes WHERE org_id = $1) AS any`, [orgId]));
    return rows[0]?.any === true;
  }

  // ---- TP1 L1 ----

  /** One node, in the staff scope; null when the organisation has none by that id. */
  async node(orgId: OrgId, id: string): Promise<StoredCatalogNode | null> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => (await nodeById(tx, orgId, id)) ?? null);
  }

  /**
   * Makes a node, unpublished, last among its siblings (a hub, a course or a sheet: last of its kind). Refuses a
   * parent that is not there (CatalogNodeMissing) and a slug its kind already has (CatalogSlugTaken).
   */
  async create(orgId: OrgId, id: string, row: CatalogNodeRow, by: string): Promise<StoredCatalogNode> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      if (row.parentId !== null && (await nodeById(tx, orgId, row.parentId, true)) === undefined) throw new CatalogNodeMissing(row.parentId);
      const position = await nextPosition(tx, orgId, row.parentId, row.kind);
      try {
        const rows = await tx.query<NodeRow>(
          `INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, position, text_language, title, subtitle, body, translations, meta, source, published, updated_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12::jsonb, $13::jsonb, false, $14)
           RETURNING ${NODE_COLUMNS}`,
          [orgId, id, row.kind, row.parentId, row.slug, position, row.textLanguage, row.title, row.subtitle, row.body, JSON.stringify(row.translations), JSON.stringify(row.meta), row.source === null ? null : JSON.stringify(row.source), by],
        );
        return toNode(rows[0]!);
      } catch (error) {
        if (isUnique(error)) throw new CatalogSlugTaken(row.slug ?? id);
        throw error;
      }
    });
  }

  /**
   * Changes a node's text, meta and source (never its kind, parent or place: `move` and `reorder` do those), when it
   * still has the version the person read; bumps the version. CatalogNodeChanged when someone saved in between.
   */
  async update(orgId: OrgId, id: string, row: Omit<CatalogNodeRow, "kind" | "parentId">, expected: number, by: string): Promise<StoredCatalogNode> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      await this.#expect(tx, orgId, id, expected);
      try {
        const rows = await tx.query<NodeRow>(
          `UPDATE learn_catalog_nodes SET slug = $3, text_language = $4, title = $5, subtitle = $6, body = $7, translations = $8::jsonb, meta = $9::jsonb, source = $10::jsonb,
                  version = version + 1, updated_by = $11, updated_at = now()
            WHERE org_id = $1 AND id = $2 RETURNING ${NODE_COLUMNS}`,
          [orgId, id, row.slug, row.textLanguage, row.title, row.subtitle, row.body, JSON.stringify(row.translations), JSON.stringify(row.meta), row.source === null ? null : JSON.stringify(row.source), by],
        );
        return toNode(rows[0]!);
      } catch (error) {
        if (isUnique(error)) throw new CatalogSlugTaken(row.slug ?? id);
        throw error;
      }
    });
  }

  /** Publishes or unpublishes one node (its children stay as they are), at the version read. */
  async setPublished(orgId: OrgId, id: string, published: boolean, expected: number, by: string): Promise<StoredCatalogNode> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      await this.#expect(tx, orgId, id, expected);
      const rows = await tx.query<NodeRow>(
        `UPDATE learn_catalog_nodes SET published = $3, version = version + 1, updated_by = $4, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING ${NODE_COLUMNS}`,
        [orgId, id, published, by],
      );
      return toNode(rows[0]!);
    });
  }

  /**
   * Puts a parent's children in the order given (one drag and drop), at the parent's version read; bumps it. The
   * order names every child once, else CatalogOrderWrong and nothing moves.
   */
  async reorder(orgId: OrgId, parentId: string, order: readonly string[], expected: number, by: string): Promise<StoredCatalogNode> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      await this.#expect(tx, orgId, parentId, expected);
      const children = await tx.query<{ id: string }>(`SELECT id FROM learn_catalog_nodes WHERE org_id = $1 AND parent_id = $2`, [orgId, parentId]);
      sameSet(children.map((c) => c.id), order);
      await tx.query(
        `UPDATE learn_catalog_nodes n SET position = o.position - 1 FROM unnest($3::text[]) WITH ORDINALITY AS o(id, position) WHERE n.org_id = $1 AND n.parent_id = $2 AND n.id = o.id`,
        [orgId, parentId, order],
      );
      const rows = await tx.query<NodeRow>(
        `UPDATE learn_catalog_nodes SET version = version + 1, updated_by = $3, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING ${NODE_COLUMNS}`,
        [orgId, parentId, by],
      );
      return toNode(rows[0]!);
    });
  }

  /**
   * Puts the hubs, the courses or the sheets (the nodes that stand alone) in the order given: the Courses page's
   * order. They have no parent to hold a version, so the order must name every one of the kind (CatalogOrderWrong),
   * and `was`, the order the person read, must still be the order (else CatalogNodeChanged, so nobody's newer order
   * is overwritten by a stale screen).
   */
  async reorderRoots(orgId: OrgId, kind: "hub" | "course" | "sheet", order: readonly string[], was: readonly string[]): Promise<void> {
    await learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      const roots = await tx.query<{ id: string; position: number }>(
        `SELECT id, position FROM learn_catalog_nodes WHERE org_id = $1 AND parent_id IS NULL AND kind = $2 ORDER BY position, id FOR UPDATE`,
        [orgId, kind],
      );
      sameSet(roots.map((r) => r.id), order);
      // Still the order read: every one of the kind, each no earlier than the one before it (ties read either way).
      const at = new Map(roots.map((r) => [r.id, r.position]));
      const same = was.length === roots.length && new Set(was).size === was.length && was.every((id, i) => at.has(id) && (i === 0 || at.get(was[i - 1]!)! <= at.get(id)!));
      if (!same) throw new CatalogNodeChanged(0);
      await tx.query(
        `UPDATE learn_catalog_nodes n SET position = o.position - 1 FROM unnest($3::text[]) WITH ORDINALITY AS o(id, position) WHERE n.org_id = $1 AND n.parent_id IS NULL AND n.kind = $2 AND n.id = o.id`,
        [orgId, kind, order],
      );
    });
  }

  /**
   * Moves a node under another parent at `position` (its new siblings after it move down one), at the node's version
   * read. Refuses a parent that is the node or under it (CatalogMoveCycle); which kind may sit under which is the API's.
   */
  async move(orgId: OrgId, id: string, parentId: string, position: number, expected: number, by: string): Promise<StoredCatalogNode> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      await this.#expect(tx, orgId, id, expected);
      if ((await nodeById(tx, orgId, parentId, true)) === undefined) throw new CatalogNodeMissing(parentId);
      const under = await tx.query<{ id: string }>(
        `WITH RECURSIVE below AS (SELECT id FROM learn_catalog_nodes WHERE org_id = $1 AND id = $2
                                  UNION SELECT n.id FROM learn_catalog_nodes n JOIN below b ON n.parent_id = b.id WHERE n.org_id = $1)
         SELECT id FROM below WHERE id = $3`,
        [orgId, id, parentId],
      );
      if (under.length > 0) throw new CatalogMoveCycle();
      const siblings = await tx.query<{ id: string }>(`SELECT id FROM learn_catalog_nodes WHERE org_id = $1 AND parent_id = $2 AND id <> $3 ORDER BY position, id`, [orgId, parentId, id]);
      const order = siblings.map((s) => s.id);
      order.splice(Math.min(Math.max(0, position), order.length), 0, id);
      await tx.query(`UPDATE learn_catalog_nodes SET parent_id = $3 WHERE org_id = $1 AND id = $2`, [orgId, id, parentId]);
      await tx.query(
        `UPDATE learn_catalog_nodes n SET position = o.position - 1 FROM unnest($3::text[]) WITH ORDINALITY AS o(id, position) WHERE n.org_id = $1 AND n.parent_id = $2 AND n.id = o.id`,
        [orgId, parentId, order],
      );
      const rows = await tx.query<NodeRow>(
        `UPDATE learn_catalog_nodes SET version = version + 1, updated_by = $3, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING ${NODE_COLUMNS}`,
        [orgId, id, by],
      );
      return toNode(rows[0]!);
    });
  }

  /** Replaces a step's cards with these, in order (a course or a sheet by id, or a widget). */
  async setCards(orgId: OrgId, stepId: string, cards: readonly ({ readonly targetId: string } | { readonly widget: unknown })[]): Promise<readonly StoredCatalogCard[]> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      if ((await nodeById(tx, orgId, stepId, true)) === undefined) throw new CatalogNodeMissing(stepId);
      await tx.query(`DELETE FROM learn_catalog_cards WHERE org_id = $1 AND step_id = $2`, [orgId, stepId]);
      for (const [position, card] of cards.entries()) {
        const target = "targetId" in card ? card.targetId : null;
        if (target !== null && (await nodeById(tx, orgId, target)) === undefined) throw new CatalogNodeMissing(target);
        await tx.query(`INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id, widget) VALUES ($1, $2, $3, $4, $5::jsonb)`, [
          orgId,
          stepId,
          position,
          target,
          "widget" in card ? JSON.stringify(card.widget) : null,
        ]);
      }
      return cardsOf(tx, orgId, [stepId]);
    });
  }

  /**
   * Replaces a hand-picked section's items with these, in order. A problem or a lesson the organisation does not
   * have: CatalogItemMissing, and nothing changes.
   */
  async setItems(orgId: OrgId, nodeId: string, items: readonly CatalogItemRow[]): Promise<readonly StoredCatalogItem[]> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      if ((await nodeById(tx, orgId, nodeId, true)) === undefined) throw new CatalogNodeMissing(nodeId);
      const problems = items.flatMap((i) => (i.problemId === null ? [] : [i.problemId]));
      const lessons = items.flatMap((i) => (i.lessonId === null ? [] : [i.lessonId]));
      const found = await tx.query<{ id: string; kind: string }>(
        `SELECT id, 'problem' AS kind FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])
         UNION ALL SELECT id, 'lesson' FROM prep_lessons WHERE org_id = $1 AND id = ANY($3::text[])`,
        [orgId, problems, lessons],
      );
      const have = new Set(found.map((f) => `${f.kind}:${f.id}`));
      const missing = [...problems.map((id) => `problem:${id}`), ...lessons.map((id) => `lesson:${id}`)].find((k) => !have.has(k));
      if (missing !== undefined) throw new CatalogItemMissing(missing.slice(missing.indexOf(":") + 1));
      await tx.query(`DELETE FROM learn_catalog_items WHERE org_id = $1 AND node_id = $2`, [orgId, nodeId]);
      for (const [position, item] of items.entries())
        await tx.query(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, lesson_id, tier, extras) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)`, [
          orgId,
          nodeId,
          position,
          item.problemId,
          item.lessonId,
          item.tier,
          JSON.stringify(item.extras),
        ]);
      return itemsOf(tx, orgId, [nodeId]);
    });
  }

  /** Deletes a node and everything under it (its children, cards and items; cards elsewhere pointing at it). False: there was none. */
  async delete(orgId: OrgId, id: string): Promise<boolean> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => (await tx.query<{ id: string }>(`DELETE FROM learn_catalog_nodes WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id])).length > 0);
  }

  /**
   * Copies a built-in catalog into the organisation's rows, as published as it is. Idempotent: a hub, roadmap, course
   * or sheet whose slug its kind already has is kept as it is, and nothing under it is copied (it has its own); a
   * step's card points at the kept one. A node whose id is taken is skipped with its subtree. Returns the ids made.
   */
  async seed(orgId: OrgId, catalog: SeedCatalog, by: string): Promise<readonly string[]> {
    return learnScoped(this.#sql, practiceStaffScope(orgId), async (tx) => {
      const existing = await tx.query<{ id: string; kind: string; slug: string | null; parent_id: string | null }>(`SELECT id, kind, slug, parent_id FROM learn_catalog_nodes WHERE org_id = $1`, [orgId]);
      const bySlug = new Map(existing.filter((e) => e.slug !== null).map((e) => [`${e.kind}:${e.slug}`, e.id]));
      const taken = new Set(existing.map((e) => e.id));
      /** A built-in id → the row it is in this organisation (made now, or kept). */
      const mapped = new Map<string, string>();
      const made: string[] = [];
      for (const node of catalog.nodes) {
        const kept = node.slug === null ? undefined : bySlug.get(`${node.kind}:${node.slug}`);
        if (kept !== undefined) {
          mapped.set(node.id, kept);
          continue;
        }
        const parent = node.parentId === null ? null : mapped.get(node.parentId);
        // Under a skipped node, not copied; a step or a section under a kept node neither (it has its own).
        if (parent === undefined || (node.slug === null && parent !== null && !made.includes(parent))) continue;
      
        if (taken.has(node.id)) continue;
        const position = parent === null ? await nextPosition(tx, orgId, null, node.kind) : node.position;
        await tx.query(
          `INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, position, text_language, title, subtitle, body, translations, meta, source, published, updated_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12::jsonb, $13::jsonb, $14, $15)`,
          [orgId, node.id, node.kind, parent, node.slug, position, node.textLanguage, node.title, node.subtitle, node.body, JSON.stringify(node.translations), JSON.stringify(node.meta), node.source === null ? null : JSON.stringify(node.source), node.published, by],
        );
        mapped.set(node.id, node.id);
        made.push(node.id);
      }
      const madeSet = new Set(made);
      for (const card of catalog.cards) {
        if (!madeSet.has(card.stepId)) continue;
        const target = card.targetId === null ? null : (mapped.get(card.targetId) ?? null);
        if (card.targetId !== null && target === null) continue;
        await tx.query(`INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id, widget) VALUES ($1, $2, $3, $4, $5::jsonb) ON CONFLICT DO NOTHING`, [
          orgId,
          card.stepId,
          card.position,
          target,
          card.widget === null ? null : JSON.stringify(card.widget),
        ]);
      }
      return made;
    });
  }

  /**
   * Learners at work on these problems or lessons since `since`: a submission, a lesson finished, or a focus session
   * on a planned task for one (distinct learners, never staff). The API shows it through the site's floor.
   */
  async activeLearners(orgId: OrgId, items: { readonly problemSlugs: readonly string[]; readonly lessonSlugs: readonly string[] }, since: Date): Promise<number> {
    if (items.problemSlugs.length === 0 && items.lessonSlugs.length === 0) return 0;
    const rows = await learnScoped(this.#sql, practiceStaffScope(orgId), (tx) =>
      tx.query<{ n: number }>(
        `WITH problems AS (SELECT id FROM practice_problems WHERE org_id = $1 AND slug = ANY($2::text[])),
              lessons AS (SELECT id FROM prep_lessons WHERE org_id = $1 AND slug = ANY($3::text[]))
         SELECT count(DISTINCT learner_id)::int AS n FROM (
           SELECT learner_id FROM practice_submissions WHERE org_id = $1 AND created_at >= $4 AND problem_id IN (SELECT id FROM problems)
           UNION ALL SELECT learner_id FROM prep_lessons_done WHERE org_id = $1 AND done_at >= $4 AND lesson_id IN (SELECT id FROM lessons)
           UNION ALL SELECT f.learner_id FROM prep_focus f JOIN prep_tasks t ON t.org_id = f.org_id AND t.id = f.task_id
                      WHERE f.org_id = $1 AND (f.ended_at IS NULL OR f.ended_at >= $4) AND f.started_at >= $4 - interval '12 hours'
                        AND (t.item_id IN (SELECT id FROM problems) OR t.item_id IN (SELECT id FROM lessons))
         ) active`,
        [orgId, items.problemSlugs, items.lessonSlugs, since.toISOString()],
      ),
    );
    return rows[0]?.n ?? 0;
  }

  /** The hub's raw headline numbers: learners, and published problems and lessons (the API shows each through the floor). */
  async headline(orgId: OrgId): Promise<{ readonly learners: number; readonly problems: number; readonly lessons: number }> {
    const rows = await learnScoped(this.#sql, practiceStaffScope(orgId), (tx) =>
      tx.query<{ learners: number; problems: number; lessons: number }>(
        `SELECT (SELECT count(*)::int FROM learners WHERE org_id = $1 AND erased_at IS NULL) AS learners,
                (SELECT count(*)::int FROM practice_problems p WHERE p.org_id = $1 AND p.published AND ${CODE_PROBLEM_SQL("p")} AND p.question_language IS DISTINCT FROM 'web') AS problems,
                (SELECT count(*)::int FROM prep_lessons WHERE org_id = $1 AND published) AS lessons`,
        [orgId],
      ),
    );
    return rows[0]!;
  }

  /**
   * Hand-picked items as a learner sees them: published problems and lessons by id, with the learner's standing
   * (null: signed out) and a lesson's quiz questions. One missing or unpublished is left out.
   */
  async itemBriefs(scope: PracticeScope, ids: { readonly problems: readonly string[]; readonly lessons: readonly string[] }): Promise<readonly CatalogItemBrief[]> {
    if (ids.problems.length === 0 && ids.lessons.length === 0) return [];
    const learner = scope.actor === "learner" ? (scope.learnerId ?? null) : null;
    return learnScoped(this.#sql, scope, async (tx) => {
      const problems = await tx.query<{ id: string; slug: string; title: string; difficulty: "easy" | "medium" | "hard"; kind: string; language: string | null; languages: unknown; tags: unknown; solved_at: string | Date | null; attempted: boolean }>(
        `SELECT p.id, p.slug, p.title, p.difficulty, p.question_kind AS kind, p.question_language AS language, p.question_languages AS languages, p.tags,
                (SELECT min(s.created_at) FROM practice_submissions s WHERE s.org_id = p.org_id AND s.problem_id = p.id AND s.learner_id = $3 AND s.status = 'passed') AS solved_at,
                EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = p.org_id AND s.problem_id = p.id AND s.learner_id = $3) AS attempted
           FROM practice_problems p
          WHERE p.org_id = $1 AND p.id = ANY($2::text[]) AND p.published`,
        [scope.orgId, [...new Set(ids.problems)], learner],
      );
      const lessons = await tx.query<{ id: string; slug: string; title: string; est_minutes: number; done_at: string | Date | null; quiz: number }>(
        `SELECT l.id, l.slug, l.title, l.est_minutes,
                (SELECT min(d.done_at) FROM prep_lessons_done d WHERE d.org_id = l.org_id AND d.lesson_id = l.id AND d.learner_id = $3) AS done_at,
                (SELECT count(*)::int FROM prep_lesson_quiz q JOIN practice_problems p ON p.org_id = q.org_id AND p.id = q.problem_id
                  WHERE q.org_id = l.org_id AND q.lesson_id = l.id AND p.published AND p.question_kind IN ('mcq', 'numeric')) AS quiz
           FROM prep_lessons l WHERE l.org_id = $1 AND l.id = ANY($2::text[]) AND l.published`,
        [scope.orgId, [...new Set(ids.lessons)], learner],
      );
      return [
        ...problems.map((p): CatalogItemBrief => {
          const listed = Array.isArray(p.languages) ? (p.languages as string[]) : [];
          return {
            kind: "problem",
            id: p.id,
            slug: p.slug,
            title: p.title,
            difficulty: p.difficulty,
            estMinutes: { easy: 20, medium: 40, hard: 60 }[p.difficulty],
            status: p.solved_at !== null ? "done" : p.attempted ? "attempted" : null,
            languages: p.kind !== "code" ? [] : listed.length > 0 ? listed : p.language === null ? [] : [p.language],
            quiz: 0,
            tags: Array.isArray(p.tags) ? (p.tags as string[]) : [],
            doneAt: p.solved_at === null ? null : new Date(p.solved_at).toISOString(),
          };
        }),
        ...lessons.map((l): CatalogItemBrief => ({ kind: "lesson", id: l.id, slug: l.slug, title: l.title, difficulty: null, estMinutes: l.est_minutes, status: l.done_at !== null ? "done" : null, languages: [], quiz: l.quiz, tags: [], doneAt: l.done_at === null ? null : new Date(l.done_at).toISOString() })),
      ];
    });
  }

  /** The version check of a write: the node must exist (CatalogNodeMissing) and have the version read (CatalogNodeChanged). */
  async #expect(tx: SqlExecutor, orgId: OrgId, id: string, expected: number): Promise<void> {
    const node = await nodeById(tx, orgId, id, true);
    if (node === undefined) throw new CatalogNodeMissing(id);
    if (node.version !== expected) throw new CatalogNodeChanged(node.version);
  }
  // ---- end L1 ----
}

// ---- the console's writes (TP1 L1) ------------------------------------------------------------------------------

/** A node as the store writes it: the API has checked it (catalogNodeProblems). */
export interface CatalogNodeRow {
  readonly kind: string;
  readonly parentId: string | null;
  readonly slug: string | null;
  readonly textLanguage: string;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly translations: unknown;
  readonly meta: unknown;
  readonly source: unknown;
}

export interface CatalogItemRow {
  readonly problemId: string | null;
  readonly lessonId: string | null;
  readonly tier: number | null;
  readonly extras: unknown;
}

/** A catalog to copy in (the built-in launch catalog, parents before children). */
export interface SeedCatalog {
  readonly nodes: readonly (CatalogNodeRow & { readonly id: string; readonly position: number; readonly published: boolean })[];
  readonly cards: readonly { readonly stepId: string; readonly position: number; readonly targetId: string | null; readonly widget: unknown }[];
}

/** A hand-picked problem or lesson as a learner sees it in a list. */
export interface CatalogItemBrief {
  readonly kind: "problem" | "lesson";
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard" | null;
  readonly estMinutes: number;
  readonly status: "done" | "attempted" | null;
  readonly languages: readonly string[];
  readonly quiz: number;
  readonly tags: readonly string[];
  /** When it was first solved, or the lesson finished; null until then. */
  readonly doneAt: string | null;
}

/** A slug its kind already has in the organisation. */
export class CatalogSlugTaken extends Error {
  constructor(readonly slug: string) {
    super(`The address ${slug} is taken; pick another`);
  }
}

/** A node (or a parent, a card's course) the organisation does not have. */
export class CatalogNodeMissing extends Error {
  constructor(readonly id: string) {
    super("That part of the catalog is not there any more; reload it");
  }
}

/** A move under the node itself or under one of its own children. */
export class CatalogMoveCycle extends Error {
  constructor() {
    super("A part cannot go under itself or under one of its own parts");
  }
}

/** An order that does not name every child exactly once. */
export class CatalogOrderWrong extends Error {
  constructor() {
    super("The order must name every part once; reload and try again");
  }
}

/** An item naming a problem or a lesson the organisation does not have. */
export class CatalogItemMissing extends Error {
  constructor(readonly id: string) {
    super(`There is no problem or lesson ${id}`);
  }
}

/** The nodes a learner reaches: published (row-level security) with every node above it published too. */
function reachable(nodes: readonly StoredCatalogNode[]): readonly string[] {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const ok = (n: StoredCatalogNode, depth = 0): boolean => n.parentId === null || (depth < 8 && byId.has(n.parentId) && ok(byId.get(n.parentId)!, depth + 1));
  return nodes.filter((n) => ok(n)).map((n) => n.id);
}

const NODE_COLUMNS = "id, kind, parent_id, slug, position, text_language, title, subtitle, body, translations, meta, source, published, version, updated_by, updated_at";
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

async function nodeById(tx: SqlExecutor, orgId: OrgId, id: string, lock = false): Promise<StoredCatalogNode | undefined> {
  const rows = await tx.query<NodeRow>(`SELECT ${NODE_COLUMNS} FROM learn_catalog_nodes WHERE org_id = $1 AND id = $2${lock ? " FOR UPDATE" : ""}`, [orgId, id]);
  return rows[0] === undefined ? undefined : toNode(rows[0]);
}

/** After the last of a parent's children (a node with no parent: after the last of its kind). */
async function nextPosition(tx: SqlExecutor, orgId: OrgId, parentId: string | null, kind: string): Promise<number> {
  const rows =
    parentId === null
      ? await tx.query<{ n: number }>(`SELECT coalesce(max(position) + 1, 0)::int AS n FROM learn_catalog_nodes WHERE org_id = $1 AND parent_id IS NULL AND kind = $2`, [orgId, kind])
      : await tx.query<{ n: number }>(`SELECT coalesce(max(position) + 1, 0)::int AS n FROM learn_catalog_nodes WHERE org_id = $1 AND parent_id = $2`, [orgId, parentId]);
  return rows[0]?.n ?? 0;
}

function sameSet(have: readonly string[], order: readonly string[]): void {
  const want = new Set(order);
  if (want.size !== order.length || want.size !== have.length || !have.every((id) => want.has(id))) throw new CatalogOrderWrong();
}

async function cardsOf(tx: SqlExecutor, orgId: OrgId, stepIds: readonly string[]): Promise<readonly StoredCatalogCard[]> {
  const rows = await tx.query<{ step_id: string; position: number; target_id: string | null; widget: unknown }>(
    `SELECT step_id, position, target_id, widget FROM learn_catalog_cards WHERE org_id = $1 AND step_id = ANY($2::text[]) ORDER BY step_id, position`,
    [orgId, stepIds],
  );
  return rows.map((c) => ({ stepId: c.step_id, position: c.position, targetId: c.target_id, widget: json(c.widget) }));
}

async function itemsOf(tx: SqlExecutor, orgId: OrgId, nodeIds: readonly string[]): Promise<readonly StoredCatalogItem[]> {
  const rows = await tx.query<{ node_id: string; position: number; problem_id: string | null; lesson_id: string | null; tier: number | null; extras: unknown }>(
    `SELECT node_id, position, problem_id, lesson_id, tier, extras FROM learn_catalog_items WHERE org_id = $1 AND node_id = ANY($2::text[]) ORDER BY node_id, position`,
    [orgId, nodeIds],
  );
  return rows.map((i) => ({ nodeId: i.node_id, position: i.position, problemId: i.problem_id, lessonId: i.lesson_id, tier: i.tier, extras: json(i.extras) }));
}
