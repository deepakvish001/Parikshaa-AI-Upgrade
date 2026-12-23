import { ContestList } from "../contest/ContestList.tsx";
import { useLearnData } from "./data.tsx";

/**
 * The proctored contests (docs/learn/CONTEST.md §8.4 #1): the contest app's list, drawn inside Learn's shell. A contest's
 * own pages (`contest/…`) are the contest app's. Lane F's (docs/learn/launch/tp-all/SEAM.md).
 */
export function Contests() {
  const { site } = useLearnData();
  return <ContestList site={site} embedded />;
}
