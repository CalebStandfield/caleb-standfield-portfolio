// A project's tags as one still row of chips that wraps when it runs out of room.
export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2 border-b border-muted-line/20 px-5 py-4 sm:px-6">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md border border-muted-line/25 bg-ink/35 px-2.5 py-1 font-mono text-[13px] text-muted-line">
          {tag}
        </li>
      ))}
    </ul>
  );
}
