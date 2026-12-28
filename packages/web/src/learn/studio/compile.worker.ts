import { makeCompiler, type Declarations, type ReactKit } from "@parikshaa/studio-kit";
import compilerAt from "@parikshaa/studio-kit/kit/compiler.js?url";
import reactAt from "@parikshaa/studio-kit/kit/react.json?url";
import reactTypesAt from "@parikshaa/studio-kit/kit/react-types.json?url";
import typesAt from "@parikshaa/studio-kit/kit/types.json?url";
import { serveBuilds, type BuildAsk } from "./compile-serve.ts";

/**
 * Code Studio's compiler, on a thread of its own (docs/learn/WEB-STUDIO.md, "Part two"). What a learner writes is only read
 * here, never run. The compiler and its declarations are files of ours, fetched when first needed and kept by their hashes.
 */
const scope = self as unknown as { postMessage(message: unknown): void; onmessage: ((event: MessageEvent<BuildAsk>) => void) | null };
const read = async <T>(at: string): Promise<T> => {
  const answer = await fetch(at);
  if (!answer.ok) throw new Error(`${answer.status}`);
  return (await answer.json()) as T;
};
const serve = serveBuilds((news) => scope.postMessage(news), {
  compiler: async () => makeCompiler(((await import(/* @vite-ignore */ new URL(compilerAt, self.location.href).href)) as { default: Parameters<typeof makeCompiler>[0] }).default),
  types: () => read<Declarations>(typesAt),
  reactTypes: () => read<Declarations>(reactTypesAt),
  react: () => read<ReactKit>(reactAt),
});
scope.onmessage = (event) => serve(event.data);
