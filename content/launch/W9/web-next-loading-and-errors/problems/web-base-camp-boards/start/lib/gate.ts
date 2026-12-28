// Slow answers without a clock. Each gate has a name. While it is shut, whoever comes to it waits; when it opens, all go on.
interface Gate {
  shut: boolean;
  waiting: (() => void)[];
}
const shared = globalThis as typeof globalThis & { gates?: Record<string, Gate> };
const gates = (shared.gates ??= {});
const gate = (name: string) => (gates[name] ??= { shut: false, waiting: [] });

export async function throughGate(name: string): Promise<void> {
  if (gate(name).shut) await new Promise<void>((go) => gate(name).waiting.push(go));
  else await new Promise((go) => setTimeout(go, 20));
}

export function shutGate(name: string): void {
  gate(name).shut = true;
}

export function openGate(name: string): void {
  gate(name).shut = false;
  for (const go of gate(name).waiting.splice(0)) go();
}
