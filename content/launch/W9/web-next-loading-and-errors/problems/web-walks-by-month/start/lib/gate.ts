// Slow answers without a clock. While the gate is shut, whoever comes to it waits; when it opens, all go on.
const shared = globalThis as typeof globalThis & { gate?: { shut: boolean; waiting: (() => void)[] } };
const gate = (shared.gate ??= { shut: false, waiting: [] });

export async function throughGate(): Promise<void> {
  if (gate.shut) await new Promise<void>((go) => gate.waiting.push(go));
  else await new Promise((go) => setTimeout(go, 20));
}

export function shutGate(): void {
  gate.shut = true;
}

export function openGate(): void {
  gate.shut = false;
  for (const go of gate.waiting.splice(0)) go();
}
