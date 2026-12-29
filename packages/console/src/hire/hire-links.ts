/** Where the candidates' pages are: the same host as this console. */
const site = () => (typeof window === "undefined" ? "" : window.location.origin);
export const jobUrl = (company: string, code: string, tag?: string): string => `${site()}/jobs/${company}.${code}${tag === undefined ? "" : `?src=${encodeURIComponent(tag)}`}`;
export const careersUrl = (company: string): string => `${site()}/careers/${company}`;
