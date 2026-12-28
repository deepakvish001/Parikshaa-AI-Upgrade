import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getMember } from "@/lib/members";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await getMember((await params).id);
  return { title: member === null ? "No such member" : `${member.name}, member card` };
}

export default async function MemberLayout({ children, params }: Props & { children: ReactNode }) {
  const member = await getMember((await params).id);
  return (
    <main>
      <h1>{member === null ? "No such member" : member.name}</h1>
      {children}
    </main>
  );
}
