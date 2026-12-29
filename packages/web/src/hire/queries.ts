import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { MINE, useHire } from "./context.tsx";

/** What Hire's pages read, each once and shared. The candidate's own is under `MINE`, which signing out empties. */

export const mineKey = [MINE] as const;
export const learnKey = [MINE, "learn"] as const;
const FRESH = 30_000;

export function useJob(company: string, code: string) {
  const { client } = useHire();
  return useQuery({ queryKey: ["hire-job", company, code], queryFn: () => client.job(company, code), staleTime: FRESH });
}
export function useCareers(company: string) {
  const { client } = useHire();
  return useQuery({ queryKey: ["hire-careers", company], queryFn: () => client.careers(company), staleTime: FRESH });
}
/** Every company's open jobs. The list stays as it was while the next one comes. */
export function useFound(query: string) {
  const { client } = useHire();
  return useQuery({ queryKey: ["hire-found", query], queryFn: () => client.find(query), staleTime: FRESH, placeholderData: keepPreviousData });
}
export function useMe() {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: [...mineKey, "me"], queryFn: client.me, enabled: signedIn, staleTime: Infinity });
}
export function useApplications() {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: [...mineKey, "applications"], queryFn: client.applications, enabled: signedIn, staleTime: FRESH });
}
/** One application; under the list's key, so that what makes the list old makes it old too. */
export function useApplication(id: string) {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: [...mineKey, "applications", id], queryFn: () => client.application(id), enabled: signedIn, staleTime: FRESH });
}
export function useInvitations() {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: [...mineKey, "invitations"], queryFn: client.invitations, enabled: signedIn, staleTime: FRESH });
}
/** The Learn record and who sees it; `site: null`, or no answer: the page says nothing of Learn. */
export function useLearn() {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: learnKey, queryFn: client.learn, enabled: signedIn, staleTime: FRESH });
}
export function useProfile() {
  const { client, signedIn } = useHire();
  return useQuery({ queryKey: [...mineKey, "profile"], queryFn: client.profile, enabled: signedIn, staleTime: FRESH });
}
