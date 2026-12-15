export function cn(
  ...inputs: Array<string | false | null | undefined>
): string {
  return inputs.filter(Boolean).join(" ");
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
});

export function prettyDate(date: string | Date): string {
  const value = typeof date === "string" ? new Date(date) : date;
  return `${dateFormatter.format(value)} ${timeFormatter.format(value)}`;
}
