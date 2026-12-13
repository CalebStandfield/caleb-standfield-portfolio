// A project's tags as one still row of chips that wraps when it runs out of room.
export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2 border-b border-muted-line/20 px-4 py-3 sm:px-6">
      {tags.map((tag) => (
        <li key={tag} className="chip">
          {tag}
        </li>
      ))}
    </ul>
  );
}
