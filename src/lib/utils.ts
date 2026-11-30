/**
 * Returns true when a content value is actually provided.
 * Empty strings, undefined and "TODO: ..." placeholders count as missing,
 * so components can hide links/icons that are not filled in yet.
 */
export function hasValue(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim() !== "" && !/^TODO\b/i.test(value.trim());
}

/** Joins class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
