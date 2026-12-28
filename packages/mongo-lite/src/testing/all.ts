import { aggregates } from "./cases-aggregate.js";
import { reads } from "./cases-read.js";
import { writes } from "./cases-write.js";
import { Cases } from "./make.js";

const c = new Cases();
reads(c);
aggregates(c);
writes(c);
export const CASES = c.all;
