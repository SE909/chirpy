
interface TagListProps {
  tags: string[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  );
}

export function TestTagList() {
  const tags = ["React", "TypeScript", "Vite"];

  return <TagList tags={tags} />;
}
