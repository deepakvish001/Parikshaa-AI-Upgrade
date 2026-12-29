import type { OrgId } from "@parikshaa/core";
import { hireOperator, hireScoped, hireStaff } from "./candidate-store.js";
import type { SqlExecutor } from "./sql.js";

/** Where a company is, how many it is, and the short address of its careers page (migration 0161). */

export interface CompanyPlace {
  /** Empty until the company writes it. */
  readonly city: string;
  readonly people: number | null;
  /** Of its careers page, `/careers/<address>`; null until it picks one. */
  readonly address: string | null;
}

export class HirePlaceStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async place(orgId: OrgId): Promise<CompanyPlace> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const said = await tx.query<{ city: string; people: number | null }>(`SELECT city, people FROM hire_company_place WHERE org_id = $1`, [orgId]);
      const own = await tx.query<{ address: string }>(`SELECT address FROM hire_addresses WHERE org_id = $1 AND current`, [orgId]);
      return { city: said[0]?.city ?? "", people: said[0]?.people ?? null, address: own[0]?.address ?? null };
    });
  }

  async save(orgId: OrgId, place: Pick<CompanyPlace, "city" | "people">, now: Date): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `INSERT INTO hire_company_place (org_id, city, people, updated_at) VALUES ($1, $2, $3, $4)
         ON CONFLICT (org_id) DO UPDATE SET city = excluded.city, people = excluded.people, updated_at = excluded.updated_at`,
        [orgId, place.city, place.people, now],
      ),
    );
  }

  /** Whether it passes for another company's address or name (migration 0162). */
  async #passesForAnother(tx: SqlExecutor, orgId: OrgId, address: string): Promise<boolean> {
    return (await tx.query<{ free: boolean }>(`SELECT hire_address_free($1, $2) AS free`, [address, orgId]))[0]?.free !== true;
  }

  /** Take an address, once. `taken`: it is, was, or passes for, another company's. */
  async choose(orgId: OrgId, address: string, now: Date): Promise<"chosen" | "has_one" | "taken"> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const has = async () => (await tx.query(`SELECT 1 FROM hire_addresses WHERE org_id = $1 AND current`, [orgId])).length > 0;
      if (await this.#passesForAnother(tx, orgId, address)) return (await has()) ? "has_one" : "taken";
      // Two at once: one of them meets the other's row here, or the unique index for one current address.
      const made = await tx.query(`INSERT INTO hire_addresses (address, org_id, chosen_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING address`, [address, orgId, now]);
      if (made.length > 0) return "chosen";
      return (await has()) ? "has_one" : "taken";
    });
  }

  /** Give a company another address, for Parikshaa's operator. The one before goes on opening its page. False: taken. */
  async move(orgId: OrgId, address: string, now: Date): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const own = await tx.query(`SELECT 1 FROM hire_addresses WHERE org_id = $1 AND address = $2`, [orgId, address]);
      if (own.length === 0 && (await this.#passesForAnother(tx, orgId, address))) return false;
      // Looked at before the old one is put down: a refusal changes nothing.
      const made = own.length > 0 ? own : await tx.query(`INSERT INTO hire_addresses (address, org_id, current, chosen_at) VALUES ($1, $2, false, $3) ON CONFLICT DO NOTHING RETURNING address`, [address, orgId, now]);
      if (made.length === 0) return false;
      await tx.query(`UPDATE hire_addresses SET current = false WHERE org_id = $1 AND current`, [orgId]);
      await tx.query(`UPDATE hire_addresses SET current = true WHERE org_id = $1 AND address = $2`, [orgId, address]);
      return true;
    });
  }

  /** Free an address of this company's, for Parikshaa's operator: it opens nothing, and may be another's. Never the present one of a company in good standing (migration 0163). */
  async free(orgId: OrgId, address: string): Promise<"freed" | "not_theirs" | "in_use"> {
    return hireScoped(this.#sql, hireOperator, async (tx) => (await tx.query<{ out: "freed" | "not_theirs" | "in_use" }>(`SELECT hire_free_address($1, $2) AS out`, [address, orgId]))[0]!.out);
  }

  /** The public ID of the verified company whose address this is or was, or null. */
  async companyAt(address: string): Promise<string | null> {
    return (await this.#sql.query<{ id: string | null }>(`SELECT hire_company_at($1) AS id`, [address]))[0]?.id ?? null;
  }
}
