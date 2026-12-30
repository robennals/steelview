/**
 * The "Held by" line under a viewpoint's summary: its holders' names, each
 * once, the first `shown` of them by name and the rest counted.
 */
export function heldByLine(names: string[], shown = 2): string {
  const unique = [...new Set(names)];
  if (unique.length <= shown + 1) return `Held by ${listNames(unique)}`;
  const others = unique.length - shown;
  return `Held by ${unique.slice(0, shown).join(', ')} and ${others} others`;
}

function listNames(names: string[]): string {
  return names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
