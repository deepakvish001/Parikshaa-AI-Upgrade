import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { ApiError } from "../api.ts";
import { ScreenLink } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, waitingForNetwork } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-ai-work.css";

/** What Work with AI's pages (LearnAiWork.tsx) and its labs (LearnAiLab.tsx) both have, so neither loads the other. */

export const TITLE = "Work with AI";
export const plural = (n: number, one: string, many = `${one}s`): string => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;

export const Back = ({ to = "ai-track", children = TITLE }: { readonly to?: string; readonly children?: ReactNode }) => (
  <ScreenLink to={to} className="aw-back">
    <ArrowLeft aria-hidden="true" />
    {children}
  </ScreenLink>
);

export function Gone() {
  return (
    <div className="vk-stack">
      <PageHead title="This page is not here" sub="It may have moved." eyebrow={<Back />} />
    </div>
  );
}

/** A page whose data is still to come, did not come, or is not open on this site; null once it is here. */
export function waits(title: string, query: UseQueryResult<unknown>): ReactNode {
  if (query.data !== undefined) return null;
  if (query.error instanceof ApiError && query.error.code === "off") return <Placeholder id="ai-track" />;
  if (isNotFound(query.error)) return <Gone />;
  return (
    <div className="vk-stack">
      <PageHead title={title} eyebrow={title === TITLE ? undefined : <Back />} />
      {waitingForNetwork(query) ? <Offline waiting /> : query.isError ? <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} /> : <Loading />}
    </div>
  );
}
