import { useQuery } from "@tanstack/react-query";
import { UserRound } from "lucide-react";
import { BtnTo, Head, Read, useHire } from "./hire-kit.tsx";
import type { HireRoute } from "./hire-nav.ts";
import { IntegrityPanel } from "./integrity-panel.tsx";

/** One applicant's signs as a page of its own (the mock's `c-case`): the same panel as in their Integrity tab. */
export default function HireCase({ at }: { at: Extract<HireRoute, { page: "case" }> }) {
  const { api, has } = useHire();
  const who = useQuery({ queryKey: ["hire", "application", at.applicationId], queryFn: () => api.application(at.applicationId) });
  const jobId = who.data?.jobId;
  const job = useQuery({ queryKey: ["hire", "job", jobId], queryFn: () => api.job(jobId!), enabled: jobId !== undefined });
  return (
    <div className="hr-page">
      <Read query={who} what="Opening">
        {(a) => (
          <>
            <Head title={a.name} sub={job.data?.title}>
              {has("applicant") ? (
                <BtnTo to={{ page: "applicant", jobId: a.jobId, applicationId: a.id }} icon={UserRound}>
                  Candidate
                </BtnTo>
              ) : null}
            </Head>
            <IntegrityPanel a={a} job={job.data} />
          </>
        )}
      </Read>
    </div>
  );
}
