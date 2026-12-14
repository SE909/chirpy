
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const formattedDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <header className="post-header">
      <Avatar user={author} />
      <div>
        <h3>{author.displayName}</h3>
        <p>@{author.username}</p>
        <time dateTime={createdAt}>{formattedDate}</time>
      </div>
    </header>
  );
}
