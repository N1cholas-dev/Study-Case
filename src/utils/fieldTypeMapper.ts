export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "date"
  | "file"
  | "url"
  | "textarea";

export function inferInputType(key: string): FieldType {
  const k = key.toLowerCase();

  if (k.includes("email")) return "email";
  if (k.includes("phone") || k.includes("tel")) return "tel";
  if (k.includes("date")) return "date";
  if (k.includes("photo") || k.includes("profile")) return "file";
  if (k.includes("linkedin") || k.includes("url")) return "url";

  // rule for textarea
  if (
    k.includes("about") ||
    k.includes("description") ||
    k.includes("summary") ||
    k.includes("message")
  ) {
    return "textarea";
  }

  return "text";
}

