export function formatLabel(key: string): string {
  if (!key) return "";

  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
