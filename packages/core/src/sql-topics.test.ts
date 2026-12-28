/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { topicsToRead } from "./learn-config.js";
import { SQL_TOPICS, sqlTopicOf, sqlTopicsOf } from "./sql-topics.js";

/** The tags of every SQL problem in content/launch, as publishing writes them: topics, then patterns, then the rest. */
function launchTags(): { slug: string; tags: string[] }[] {
  const root = fileURLToPath(new URL("../../../content/launch/", import.meta.url));
  return readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((path) => path.endsWith("item.json"))
    .map((path) => JSON.parse(readFileSync(root + path, "utf8")) as { schema: string; slug: string; tags: { topics?: string[]; patterns?: string[]; extra?: string[] } })
    .filter((item) => item.schema.includes("/sql-problem@"))
    .map(({ slug, tags }) => ({ slug, tags: [...new Set([...(tags.topics ?? []), ...(tags.patterns ?? []), ...(tags.extra ?? [])])] }));
}

describe("an SQL problem's topics", () => {
  it("are few, and put two words for one thing together", () => {
    expect(SQL_TOPICS.length).toBeGreaterThanOrEqual(15);
    expect(SQL_TOPICS.length).toBeLessThanOrEqual(20);
    expect(sqlTopicOf("aggregation")).toBe(sqlTopicOf("aggregates"));
    expect(sqlTopicOf("grouping")).toBe(sqlTopicOf("group-by"));
    expect(sqlTopicOf("subquery")).toBe(sqlTopicOf("subqueries"));
    expect(sqlTopicOf("fraud")).toBeUndefined();
    expect(SQL_TOPICS.filter((name) => name.length > 19)).toEqual([]);
  });

  it("come in the tags' order, each once; a NULL to mind is a topic only near the front", () => {
    expect(sqlTopicsOf(["sql", "joins", "left-join", "anti-join", "null-handling"])).toEqual(["Joins", "Missing rows"]);
    expect(sqlTopicsOf(["null-handling", "coalesce-default"])).toEqual(["NULLs"]);
    expect(sqlTopicsOf(["sql"])).toEqual([]);
  });

  it("are what every page reads for an SQL problem, whose tags of its own stand in when none is known", () => {
    expect(topicsToRead({ tags: ["sql", "sorting", "group-by"], languages: ["sql"] }, ["Sorting"])).toEqual(["Sorting and limits", "Group by"]);
    expect(topicsToRead({ tags: ["sql", "my-topic"], languages: ["sql"] }, [])).toEqual(["my-topic"]);
    expect(topicsToRead({ tags: ["arrays"], languages: ["python"] }, [])).toEqual(["Arrays"]);
  });

  it("name every SQL problem of the starter course", () => {
    const starter = readFileSync(fileURLToPath(new URL("../../api/src/content/sql-starter.ts", import.meta.url)), "utf8");
    const tags = [...starter.matchAll(/"tags": \[([^\]]*)\]/g)].map((m) => [...m[1]!.matchAll(/"([^"]+)"/g)].map((t) => t[1]!));
    expect(tags.length).toBeGreaterThan(4);
    expect(tags.filter((t) => sqlTopicsOf(t).length === 0)).toEqual([]);
  });

  it("name every SQL problem of content/launch, and every topic has some", () => {
    const all = launchTags();
    expect(all.length).toBeGreaterThan(200);
    expect(all.filter(({ tags }) => sqlTopicsOf(tags).length === 0).map(({ slug }) => slug)).toEqual([]);
    const count = new Map(SQL_TOPICS.map((name) => [name, all.filter(({ tags }) => sqlTopicsOf(tags).includes(name)).length]));
    expect([...count].filter(([, n]) => n < 3)).toEqual([]);
  });
}, 60_000);
