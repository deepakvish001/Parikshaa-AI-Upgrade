// So far a notice knows only its title.
interface NoticeProps {
  title: string;
}

export default function Notice({ title }: NoticeProps) {
  return (
    <article className="notice">
      <h2>{title}</h2>
    </article>
  );
}
