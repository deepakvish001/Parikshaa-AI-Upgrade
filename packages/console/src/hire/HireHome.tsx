import { useQuery } from "@tanstack/react-query";
import { Box, count, Head, None, plural, Read, Table, Tag, useHire } from "./hire-kit.tsx";
import { JOB_STATUS } from "./hire-words.ts";

/** Hiring's first page. */
export default function HireHome() {
  const { api } = useHire();
  const jobs = useQuery({ queryKey: ["hire", "jobs"], queryFn: () => api.jobs() });
  return (
    <div className="hr-page">
      <Head title="Hiring" />
      <Read query={jobs} what="Loading your jobs">
        {(rows) => (
          <Box title="Jobs">
            {rows.length === 0 ? (
              <None>No jobs yet.</None>
            ) : (
              <Table label="Jobs" columns={[{ name: "Job" }, { name: "Applicants", end: true }, { name: "Status" }]}>
                {rows.map((j) => (
                  <tr key={j.id}>
                    <td>
                      <b>{j.title}</b>
                      <p className="hr-mut hr-sm">
                        {j.location === "" ? null : `${j.location}, `}
                        {plural(j.openings, "seat")}
                      </p>
                    </td>
                    <td className="hr-end num">{count(j.applicants)}</td>
                    <td>
                      <Tag tone={JOB_STATUS[j.status][1]}>{JOB_STATUS[j.status][0]}</Tag>
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </Box>
        )}
      </Read>
    </div>
  );
}
