import type { LabAtHand, LabBoard, LabCell, LabList, LabPage, LabStep, LabTables, LabVerdict } from "@parikshaa/core/browser";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PracticeClient, ReadingOptions } from "../practice/client.ts";
import { useLearnQuery, useReading } from "./data.tsx";

/** Labs (docs/learn/DATA-LABS.md): their calls, and the hooks that read them. The shapes are the API's (@parikshaa/core lab.ts). */
const read = ({ textLang }: ReadingOptions): string => (textLang === undefined ? "" : `?textLang=${encodeURIComponent(textLang)}`);
const at = (slug: string, rest = ""): string => `/labs/${encodeURIComponent(slug)}${rest}`;

export class LabsApi {
  constructor(
    readonly client: PracticeClient,
    readonly reading: ReadingOptions = {},
  ) {}

  #post<T>(slug: string, activity: string, what: string, body: object = {}): Promise<T> {
    return this.client.request(`${at(slug, `/activities/${encodeURIComponent(activity)}/${what}`)}${read(this.reading)}`, { method: "POST", body: JSON.stringify(body) });
  }

  list = (): Promise<LabList> => this.client.request(`/labs${read(this.reading)}`);
  atHand = (): Promise<LabAtHand> => this.client.request(`/lab-at-hand${read(this.reading)}`);
  board = (slug: string): Promise<LabBoard> => this.client.request(at(slug, "/board"));
  tables = (): Promise<LabTables> => this.client.request(`/lab-tables${read(this.reading)}`);
  lab = (slug: string): Promise<LabPage> => this.client.request(`${at(slug)}${read(this.reading)}`);
  /** Where the notebook reads a table from: another version has another address. */
  file = (slug: string, file: string, version: number): string => this.client.address(at(slug, `/files/${encodeURIComponent(file)}?v=${version}`));
  save = (slug: string, cells: readonly LabCell[], saves: number, leaving = false): Promise<{ readonly saves: number }> =>
    this.client.request(at(slug, "/cells"), { method: "PUT", body: JSON.stringify({ cells, saves }), ...(leaving ? { keepalive: true } : {}) });
  check = (slug: string, activity: string, given: { readonly cells: readonly LabCell[] } | { readonly number: number } | { readonly choice: number }) => this.#post<LabVerdict>(slug, activity, "check", given);
  hint = (slug: string, activity: string, hint: number) => this.#post<LabStep>(slug, activity, "hint", { hint });
  answer = (slug: string, activity: string) => this.#post<LabStep>(slug, activity, "answer");
}

export const useLabs = (): UseQueryResult<LabList> => useReading(["labs"], (client, reading) => new LabsApi(client, reading).list(), { session: false });
export const useLabAtHand = (): UseQueryResult<LabAtHand> => useReading(["labs", "at-hand"], (client, reading) => new LabsApi(client, reading).atHand(), {});
export const useLabBoard = (slug: string): UseQueryResult<LabBoard> => useLearnQuery(["labs", "board", slug], (client) => new LabsApi(client).board(slug));
export const useLabTables = (): UseQueryResult<LabTables> => useReading(["labs", "tables"], (client, reading) => new LabsApi(client, reading).tables(), { session: false });
export const useLab = (slug: string): UseQueryResult<LabPage> => useReading(["labs", "one", slug], (client, reading) => new LabsApi(client, reading).lab(slug), { session: false });
/** How large a table is, in words: "2,035 rows, 6 columns". */
export const labSize = ({ rows, columns }: { readonly rows: number; readonly columns: readonly unknown[] }): string => `${rows.toLocaleString("en-IN")} rows, ${columns.length === 1 ? "1 column" : `${columns.length} columns`}`;
export const labPath = (slug: string): string => `labs/${slug}`;
