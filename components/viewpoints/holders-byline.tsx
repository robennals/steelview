'use client';

import { useCallback, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Holder } from '@/lib/content/viewpoint-links';
import { heldByLine } from '@/lib/content/holders';
import { InfoSheet } from '@/components/topic/info-sheet';
import { formatDate } from '@/components/report/format';

type HoldersBylineProps = {
  /** The viewpoint's name, which the sheet's title repeats. */
  name: string;
  holders: Holder[];
};

/**
 * A line under a viewpoint's summary naming real people who hold it. Tapping
 * it opens what each has said, how their view differs where it does, and a
 * link to where they said it.
 */
export function HoldersByline({ name, holders }: HoldersBylineProps) {
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const close = useCallback(() => setTrigger(null), []);
  const titleId = useId();
  return (
    <>
      <button type="button" className="sv-row__byline" onClick={event => setTrigger(event.currentTarget)} aria-haspopup="dialog">
        {heldByLine(holders.map(holder => holder.name))}
      </button>
      {/* Rendered on the page's body: the row's heading ignores clicks, so a
          row opens wherever it is clicked, and a sheet inside it would too. */}
      {trigger && createPortal(
        <InfoSheet eyebrow="Who holds this view" labelledBy={titleId} trigger={trigger} onClose={close}>
          <h2 id={titleId} className="sv-holders__title">{name}</h2>
          {holders.map(holder => (
            <figure key={holder.url + holder.words} className="sv-source">
              <figcaption className="sv-holders__who">{holder.who} · {formatDate(holder.date)}</figcaption>
              <blockquote cite={holder.url}><p>{holder.words}</p></blockquote>
              {holder.differs && <p className="sv-holders__differs">Differs: {holder.differs}</p>}
              <figcaption><a href={holder.url} target="_blank" rel="noreferrer noopener">Read where they said it</a></figcaption>
            </figure>
          ))}
        </InfoSheet>,
        document.body,
      )}
    </>
  );
}
