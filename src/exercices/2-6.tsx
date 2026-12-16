function Badge({ count }: { count: number }) {
  return <span>{count}</span>;
}

// count && ... retournerait le nombre 0, que React affiche.
export function Notifications({ count }: { count: number }) {
  return <div>{count > 0 && <Badge count={count} />}</div>;
}
