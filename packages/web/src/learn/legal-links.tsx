import { useLearnQuery, useSettings } from "./data.tsx";

/**
 * Links to the site's Terms, Privacy and Refund pages (lane H), which are pages of their own on the open web
 * (packages/api/src/public-html.ts). Nothing, and no request, while none of them is switched on; and only those that are
 * published, which the server knows (`GET /practice/:site/legal`).
 */

interface LegalLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export function LegalLinks({ className }: { readonly className?: string }) {
  const { features } = useSettings();
  return features.termsPage || features.privacyPage || features.refundPage ? <Links {...(className === undefined ? {} : { className })} /> : null;
}

function Links({ className }: { readonly className?: string }) {
  const read = useLearnQuery(["legal"], (client) => client.request<{ readonly links: readonly LegalLink[] }>("/legal"), { session: false, staleTime: 5 * 60_000 });
  const links = read.data?.links ?? [];
  if (links.length === 0) return null;
  return (
    <nav className={className} aria-label="Legal">
      {links.map((l) => (
        <a key={l.id} href={l.href}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
