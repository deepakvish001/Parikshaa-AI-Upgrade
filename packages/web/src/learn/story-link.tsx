import type { ExperienceItem } from "./api-space.ts";
import { ScreenLink } from "./context.tsx";
import { count, Logo, monthOf, plain, VerdictTag } from "./space-parts.tsx";

/** One write-up in a list: the company, the role, how it went, its rounds and how it starts. */
export function StoryLink({ e }: { readonly e: ExperienceItem }) {
  return (
    <ScreenLink to={`experiences/${e.id}`} className="lds-story">
      <Logo name={e.company.name} size={40} />
      <span className="lds-story-h">
        <b>
          {e.company.name}, {e.role}
        </b>{" "}
        <VerdictTag verdict={e.verdict} />
      </span>
      <span className="lds-line">{plain(e.excerpt)}</span>
      <span className="lds-meta ln-faint">
        <span>{count(e.rounds.length, "round", "rounds")}</span> <span>{monthOf(e.interviewed)}</span> <span>By {e.author}</span> {e.votes === 0 ? null : <span>{count(e.votes, "person found it", "people found it")} helpful</span>}
      </span>
    </ScreenLink>
  );
}
