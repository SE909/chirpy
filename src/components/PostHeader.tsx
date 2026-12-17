import { Link } from "react-router";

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
        <h3><Link to={`/profile/${author.username}`}>{author.displayName}</Link></h3>
        <p>@{author.username}</p>

        <time dateTime={createdAt}>
          {formatRelativeTime(createdAt)}
        </time>
      </div>
    </header>
  );
}
