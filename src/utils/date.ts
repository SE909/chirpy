
export function formatRelativeTime(
  iso: string,
  now: Date = new Date()
): string {
  const date = new Date(iso);

  const differenceInSeconds =
    (date.getTime() - now.getTime()) / 1000;

  const absoluteDifference = Math.abs(differenceInSeconds);

  const formatter = new Intl.RelativeTimeFormat("fr", {
    numeric: "auto",
  });

  if (absoluteDifference < 60) {
    return formatter.format(
      Math.round(differenceInSeconds),
      "second"
    );
  }

  if (absoluteDifference < 3600) {
    return formatter.format(
      Math.round(differenceInSeconds / 60),
      "minute"
    );
  }

  if (absoluteDifference < 86400) {
    return formatter.format(
      Math.round(differenceInSeconds / 3600),
      "hour"
    );
  }

  return formatter.format(
    Math.round(differenceInSeconds / 86400),
    "day"
  );
}
