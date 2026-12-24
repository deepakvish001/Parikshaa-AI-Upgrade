import type { ComponentProps, ComponentType } from "react";
import { lazy } from "../lazy-chunk.ts";

/** For what a page is whole without (a card, a banner): nothing in its place when it does not come. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const optional = <T extends ComponentType<any>>(get: () => Promise<{ default: T }>): ComponentType<ComponentProps<T>> => lazy(get, (() => null) as unknown as T);
