import { MongoError, notHere } from "./errors.js";
import type { BSONRegExp } from "./values.js";

/** A pattern of MongoDB's (PCRE) as JavaScript's own. What JavaScript cannot say is an error, not another meaning. */
export function toRegExp(pattern: string, options: string): RegExp {
  let flags = "";
  let source = pattern;
  let extended = false;
  for (const o of options) {
    if (o === "i" || o === "m" || o === "s") flags += flags.includes(o) ? "" : o;
    else if (o === "x") extended = true;
    else if (o !== "u") throw new MongoError(51108, ` invalid flag in regex options: ${o}`);
  }
  const inline = /^\(\?([imsx]+)\)/.exec(source);
  if (inline) {
    source = source.slice(inline[0].length);
    for (const o of inline[1]!) {
      if (o === "x") extended = true;
      else if (!flags.includes(o)) flags += o;
    }
  }
  if (extended) source = source.replace(/\\.|\[(?:\\.|[^\]\\])*\]|\s+|#.*/gs, (m) => (/^(\s|#)/.test(m) ? "" : m));
  if (/\\[AzZGQEhHRKX]|\[\[:\w+:\]\]|\(\?>|[*+?}]\+/.test(source.replace(/\\\\/g, ""))) throw notHere(`this part of a regular expression: ${pattern}`);
  try {
    return new RegExp(source, `${flags}u`);
  } catch {
    try {
      return new RegExp(source, flags);
    } catch (e) {
      throw new MongoError(51091, `Regular expression is invalid: ${why((e as Error).message)}`);
    }
  }
}

/** JavaScript's complaint about a pattern in the words the server's library uses, for the common ones. */
function why(message: string): string {
  if (/Unterminated group/.test(message)) return "missing closing parenthesis";
  if (/Unmatched '\)'/.test(message)) return "unmatched closing parenthesis";
  if (/Unterminated character class/.test(message)) return "missing terminating ] for character class";
  if (/Nothing to repeat/.test(message)) return "quantifier does not follow a repeatable item";
  if (/\\ at end/.test(message)) return "\\ at end of pattern";
  return message.replace(/^Invalid regular expression: /, "");
}

export const compileRegex = (r: BSONRegExp): RegExp => toRegExp(r.pattern, r.options);
