'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { FilterChips } from '@/components/report/controls';
import { panelsKey } from '@/lib/chart/series-chart';

const noSubscription = () => () => {};

/**
 * A reading drawn as stacked panels, with chips to choose which panels are
 * shown: the low-enriched total, the 20% stock, the 60% stock. As in any
 * filter, nothing chosen means every panel. Each choice is its own drawing,
 * made on the server (`views`, keyed by `panelsKey`), so the panels shown
 * keep the whole height between them. Without JavaScript every panel is
 * drawn, and there are no chips.
 */
export function PanelPicker({ label, titles, views }: {
  label: string;
  titles: string[];
  views: Array<{ key: string; node: ReactNode }>;
}) {
  const enhanced = useSyncExternalStore(noSubscription, () => true, () => false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const all = panelsKey(titles.map((_, i) => i));
  const chosen = titles.flatMap((title, i) => (selected.has(title) ? [i] : []));
  const current = chosen.length === 0 ? all : panelsKey(chosen);
  return (
    <div className="sv-panel-picker">
      {enhanced && (
        <FilterChips
          label={label}
          selected={selected}
          onChange={setSelected}
          choices={titles.map(title => ({ value: title, label: title }))}
        />
      )}
      {views.map(view => (
        <div key={view.key} className="sv-panel-picker__view" data-panels={view.key} hidden={view.key !== current}>{view.node}</div>
      ))}
    </div>
  );
}
