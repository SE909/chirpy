
interface PostBodyProps {
  content: string;
}

export function PostBody({ content }: PostBodyProps) {
  return (
    <div className="post-body">
      <p>{content}</p>
    </div>
  );
}
