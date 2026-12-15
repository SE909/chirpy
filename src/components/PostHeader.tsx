
import type { User } from "../types";
import { Avatar } from "./Avatar";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} />

      <div className="post-header__info">
        <h3>{author.displayName}</h3>
        <p>@{author.username}</p>

        <time dateTime={createdAt}>
          {formatRelativeTime(createdAt)}
        </time>
      </div>
    </header>
  );
}
