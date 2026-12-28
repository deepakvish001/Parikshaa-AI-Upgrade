type CareTipsProps = { name: string; tips: string[] };

export function CareTips({ name, tips }: CareTipsProps) {
  return (
    <button type="button" className="tips-button">
      Show care tips for {name}
    </button>
  );
}
