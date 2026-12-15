
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
}

export function UserSuggestion({ user }: UserSuggestionProps) {
  return (
    <div className="user-suggestion">
      <Avatar user={user} size={40} />

      <div className="user-suggestion__info">
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </div>

      <button type="button" className="follow-button">
        Suivre
      </button>
    </div>
  );
}
