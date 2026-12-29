import type { PublicJob } from "./client.ts";
import { useInvitations } from "./queries.ts";

/** Whether the signed-in candidate was invited to this job (P11): they may then apply past its last day and its limit (B18). */
export function useInvited(job: PublicJob): boolean {
  const invitations = useInvitations();
  return invitations.data?.some((i) => i.company.publicId === job.company.publicId && i.job.code === job.code) ?? false;
}
