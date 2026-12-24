import type { FastifyReply } from "fastify";
import { z } from "zod";
import { IDE_LANGUAGES, TOOLS_LIMITS } from "@parikshaa/core";
import { SavedCodeFull, ToolsChanged, ToolsTaken, type FileDraft } from "@parikshaa/store";
import { LearnIde } from "./learn-ide.js";
import { LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { storable } from "./learn-tools-text.js";
import * as S from "./schemas.js";

/**
 * The IDE and saved code (TP7): the learner's routes under `/practice/:site`. Lane G's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. What the IDE offers is set in the console with
 * aptitude's settings (learn-aptitude-routes.ts). No staff route reads a learner's code.
 */

const L = TOOLS_LIMITS;
const id = z.string().regex(/^[A-Za-z0-9-]{1,64}$/);
const language = z.enum(IDE_LANGUAGES);
const folder = z.object({ id: z.string(), name: z.string(), files: z.number() });
const file = z.object({ id: z.string(), folderId: z.string().nullable(), title: z.string(), language, bytes: z.number(), version: z.number(), updatedAt: z.string() });
const draft = {
  folderId: id.nullable(),
  title: storable(z.string().trim().min(1).max(L.fileTitle)),
  language,
  source: z.string().max(L.source),
  input: z.string().max(L.input),
};
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

export function registerLearnIdeRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnIde): void {
  const guard = laneGuards(deps);
  const answering = async (reply: FastifyReply, fn: () => Promise<unknown>): Promise<void> => {
    try {
      await fn();
    } catch (error) {
      if (error instanceof ToolsChanged) await reply.code(409).send({ error: "stale", message: "This file was saved from somewhere else since you opened it" });
      else if (error instanceof ToolsTaken) await reply.code(409).send({ error: "taken", message: error.message });
      else if (error instanceof SavedCodeFull) await reply.code(409).send({ error: "limit_reached", message: error.message });
      else throw error;
    }
  };

  routes.get(
    "/practice/:site/ide",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "What the IDE offers", description: "Open: its languages, the program a new tab holds in each, and a run's limits. 403 `off` while the screen is off.", security: LANE_OPEN, params: laneSite,
        response: { 200: z.object({ languages: z.array(z.object({ id: language, starter: z.string() })).readonly(), limits: z.object({ seconds: z.number(), mb: z.number() }) }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ide", reply))) return;
      return reply.send(await lane.offered(site.orgId));
    },
  );

  routes.post(
    "/practice/:site/ide/run",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Run a program on input of the learner's own", description: "In a language the IDE offers (409 `language_not_offered`). The limits and the rate of a lesson's Run, counted together with it (429). Nothing is recorded.", security: LANE_LEARNER, params: laneSite,
        body: z.object({ language: z.string().min(1).max(20), source: z.string().max(L.source), input: z.string().max(1024 * 1024).optional() }), response: { 200: S.runResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ide", reply))) return;
      return reply.send(await lane.run(who.site.orgId, who.learner, request.body));
    },
  );

  routes.get(
    "/practice/:site/saved-code",
    { schema: { tags: LANE_PRACTICE, summary: "The learner's saved code: folders and files, without their text", security: LANE_LEARNER, params: laneSite, response: { 200: z.object({ folders: z.array(folder).readonly(), files: z.array(file).readonly() }), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      return reply.send(await lane.store.list(who.site.orgId, who.learner.id));
    },
  );

  const fileParams = laneSite.extend({ file: id });
  routes.get(
    "/practice/:site/saved-code/files/:file",
    { schema: { tags: LANE_PRACTICE, summary: "One of the learner's saved files", security: LANE_LEARNER, params: fileParams, response: { 200: file.extend({ source: z.string(), input: z.string() }), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      const found = await lane.store.file(who.site.orgId, who.learner.id, request.params.file);
      return found === null ? reply.code(404).send({ error: "not_found", message: "That file is not there any more" }) : reply.send(found);
    },
  );
  routes.post(
    "/practice/:site/saved-code/files",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Save code as a new file", description: `Under an id the browser made, so a save sent twice makes one file. At most ${L.files} files of ${L.source / 1000} KB (409 \`limit_reached\`).`, security: LANE_LEARNER, params: laneSite,
        body: z.object({ id, ...draft }), response: { 200: file, 201: file, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      const { id: fileId, ...body } = request.body;
      return answering(reply, async () => {
        const { file: saved, made } = await lane.store.addFile(who.site.orgId, who.learner.id, fileId, LearnIde.clean(body) as FileDraft);
        return reply.code(made ? 201 : 200).send(saved);
      });
    },
  );
  routes.patch(
    "/practice/:site/saved-code/files/:file",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Change a saved file, its name or its folder", description: "Only what is given, with the `version` it was read at: 409 `stale` when it was saved from another tab since.", security: LANE_LEARNER, params: fileParams,
        body: z.object({ version: z.number().int().min(1), folderId: draft.folderId.optional(), title: draft.title.optional(), language: language.optional(), source: draft.source.optional(), input: draft.input.optional() }),
        response: { 200: file, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      const { version, ...change } = request.body;
      return answering(reply, async () => {
        const saved = await lane.store.changeFile(who.site.orgId, who.learner.id, request.params.file, LearnIde.clean(change), version);
        return saved === null ? reply.code(404).send({ error: "not_found", message: "That file is not there any more" }) : reply.send(saved);
      });
    },
  );
  routes.delete(
    "/practice/:site/saved-code/files/:file",
    { schema: { tags: LANE_PRACTICE, summary: "Delete a saved file", description: "Deleting it again changes nothing.", security: LANE_LEARNER, params: fileParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      await lane.store.removeFile(who.site.orgId, who.learner.id, request.params.file);
      return reply.code(204).send(null);
    },
  );

  const name = z.object({ name: storable(z.string().trim().min(1).max(L.folderName)) });
  const folderParams = laneSite.extend({ folder: id });
  routes.post(
    "/practice/:site/saved-code/folders",
    { schema: { tags: LANE_PRACTICE, summary: "Make a folder for saved code", description: `A name there already answers that folder. At most ${L.folders}.`, security: LANE_LEARNER, params: laneSite, body: name, response: { 200: folder, ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      return answering(reply, async () => reply.send(await lane.store.addFolder(who.site.orgId, who.learner.id, request.body.name)));
    },
  );
  routes.patch(
    "/practice/:site/saved-code/folders/:folder",
    { schema: { tags: LANE_PRACTICE, summary: "Rename a folder", security: LANE_LEARNER, params: folderParams, body: name, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      return answering(reply, async () =>
        (await lane.store.renameFolder(who.site.orgId, who.learner.id, request.params.folder, request.body.name))
          ? reply.code(204).send(null)
          : reply.code(404).send({ error: "not_found", message: "That folder is not there any more" }),
      );
    },
  );
  routes.delete(
    "/practice/:site/saved-code/folders/:folder",
    { schema: { tags: LANE_PRACTICE, summary: "Delete a folder", description: "Its files stay, in no folder.", security: LANE_LEARNER, params: folderParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "saved-code", reply))) return;
      lane.paced(who.learner);
      await lane.store.removeFolder(who.site.orgId, who.learner.id, request.params.folder);
      return reply.code(204).send(null);
    },
  );
}
