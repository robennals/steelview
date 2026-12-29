/**
 * How a click names the statement it opened the list of every quote from,
 * among the items it asks that list to show first (`HighlightedQuotes`, which
 * otherwise holds quote anchors). The key is the statement's
 * (`QuoteClaim.keys`): a footnote's `noteClaimKey`, or a card's `cardClaimKey`.
 */
const PREFIX = 'claim:';

export function claimFocus(key: string): string {
  return `${PREFIX}${key}`;
}

/** The statement keys among a click's items. */
export function focusedClaims(items: readonly string[]): string[] {
  return items.flatMap(item => (item.startsWith(PREFIX) ? [item.slice(PREFIX.length)] : []));
}

/** Names a card of quotes' statement, its heading, in its viewpoint. */
export function cardClaimKey(viewpointId: string, heading: string): string {
  return `card:${viewpointId}:${heading}`;
}

/** Names the statement a footnote marks, by its `citationKey`, in its viewpoint: two viewpoints can cite the same phrase. */
export function noteClaimKey(viewpointId: string, citationKey: string): string {
  return `note:${viewpointId}:${citationKey}`;
}
