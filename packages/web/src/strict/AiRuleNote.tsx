import { Bot, BotOff } from "lucide-react";
import type { AiRule } from "@parikshaa/core/browser";
import { useWords } from "./words.ts";
import "./strict.css";

/** Whether AI may be used on this question (docs/HIRE-V2.md §10 M3), said at the question itself. */
export default function AiRuleNote({ rule, assistant, watched }: { readonly rule: AiRule; readonly assistant: boolean; readonly watched: boolean }) {
  const { w } = useWords();
  const Icon = rule === "off" ? BotOff : Bot;
  return (
    <div className="st-ai" role="note">
      <Icon aria-hidden="true" />
      <div>
        <p>
          <b>{w(`ai_${rule}`)}</b>
        </p>
        <p>
          {w(rule === "limited" && assistant ? "ai_limited_here" : `ai_${rule}_more`)}
          {/* The watching is the same whatever the rule: someone who opens a tool elsewhere should know. */}
          {watched && rule !== "off" && !assistant ? ` ${w("ai_watched")}` : null}
        </p>
      </div>
    </div>
  );
}
