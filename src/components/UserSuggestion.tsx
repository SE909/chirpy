import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
  following: boolean;
  onToggleFollow: () => void;
}

export function UserSuggestion({ user, following, onToggleFollow }: UserSuggestionProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <strong className="user-row__name">{user.displayName}</strong>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-label={`${following ? "Suivi" : "Suivre"} : ${user.displayName}`}
        aria-pressed={following}
        onClick={onToggleFollow}
      >
        {following ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
