import { aggregates } from "./cases-aggregate.js";
import { reads } from "./cases-read.js";
import { indexes } from "./cases-index.js";
import { writes } from "./cases-write.js";
import { Cases } from "./make.js";

const c = new Cases();
reads(c);
aggregates(c);
writes(c);
indexes(c);
export const CASES = c.all;
