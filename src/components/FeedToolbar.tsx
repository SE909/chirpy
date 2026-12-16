import "./FeedToolbar.css";

export type SortMode = "recent" | "popular";

interface FeedToolbarProps {
  query: string;
  sortMode: SortMode;
  onQueryChange: (query: string) => void;
  onSortChange: (mode: SortMode) => void;
}

export function FeedToolbar({
  query,
  sortMode,
  onQueryChange,
  onSortChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label className="feed-toolbar__search">
        <span className="sr-only">Rechercher dans les posts</span>
        <input
          type="search"
          placeholder="Rechercher dans les posts"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>

      <div className="segmented" role="group" aria-label="Trier les posts">
        <button
          className="segmented__btn"
          type="button"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortChange("recent")}
        >
          Récents
        </button>
        <button
          className="segmented__btn"
          type="button"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortChange("popular")}
        >
          Populaires
        </button>
      </div>
    </div>
  );
}
