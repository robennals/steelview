import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countOutcomes, endLabelWidth, placeEndLabel, placeEndLabels, placePeriodLabels } from './period-layout';

test('a label that fits its bar goes inside', () => {
  assert.deepEqual(placePeriodLabels([{ left: 0, right: 60, label: 'Skilled worker' }]), ['inside']);
});

test('a label that does not fit goes right of its bar when that stretch of the row is free', () => {
  assert.deepEqual(placePeriodLabels([{ left: 10, right: 15, label: 'Pause' }]), ['right']);
  // Not past the end of the axis.
  assert.deepEqual(placePeriodLabels([{ left: 90, right: 95, label: 'Second blockade' }]), ['omitted']);
});

test('a label with neither room is omitted rather than set on a line of its own', () => {
  // The next bar starts straight after this one.
  assert.deepEqual(placePeriodLabels([{ left: 10, right: 15, label: 'First' }, { left: 18, right: 90, label: 'Second blockade' }]), ['omitted', 'inside']);
  // A bar of the same row drawn earlier counts too.
  assert.deepEqual(placePeriodLabels([{ left: 20, right: 80, label: 'Earlier on the list' }, { left: 10, right: 15, label: 'Pause' }]), ['inside', 'omitted']);
});

test('stages drawn over one another: only the part of a bar left showing can hold its label', () => {
  // Bleek's coding: explore from 1939, pursue from 1942, acquire from 1945, none ended, on a 1939–2017 axis.
  const at = (year: number) => ((year - 1939) / 78.5) * 100;
  const bars = [
    { left: at(1939), right: 100, label: 'Explore' },
    { left: at(1942), right: 100, label: 'Pursue' },
    { left: at(1945), right: 100, label: 'Acquire' },
  ];
  assert.deepEqual(placePeriodLabels(bars), ['omitted', 'omitted', 'inside']);
  // Stages that all end together: a label beside the stack would name the last stage drawn, so only it is labelled.
  assert.deepEqual(placePeriodLabels([{ left: 30, right: 40, label: 'Explore' }, { left: 35, right: 40, label: 'Pursue' }]), ['omitted', 'right']);
  // A long first stage shows its label even though a later one covers its end.
  assert.deepEqual(placePeriodLabels([{ left: 0, right: 100, label: 'Explore' }, { left: 50, right: 100, label: 'Pursue' }]), ['inside', 'inside']);
});

test('a bar with no label needs no room', () => {
  assert.deepEqual(placePeriodLabels([{ left: 0, right: 1, label: '' }]), ['none']);
});

test('an outcome label goes right of the row end when the axis has room', () => {
  // "New leader, 1989" is 16 characters: ~126px, so 42% of a 300px track.
  assert.equal(placeEndLabel([{ left: 35, right: 56 }], 'New leader, 1989', 300), 'right');
  // On a 200px track it no longer fits after 56%, nor inside the bar, but does before it starts? 63% > 35%: below.
  assert.equal(placeEndLabel([{ left: 35, right: 56 }], 'New leader, 1989', 200), 'below');
});

test('a row running to the axis end holds its label inside its last bar', () => {
  // Iran: 1974–1979, then 1984 on, still open.
  assert.equal(placeEndLabel([{ left: 35, right: 42 }, { left: 48, right: 100 }], 'Never given up', 300), 'inside');
});

test('a label goes left of the row start when neither end has room', () => {
  // A short late bar near the axis end, with plenty of room before it.
  assert.equal(placeEndLabel([{ left: 80, right: 95 }], 'Lost a war, 1991', 300), 'left');
});

test('an inside label may not run over another bar of the row', () => {
  // The last bar is long enough, but an earlier bar overlaps its end.
  assert.equal(placeEndLabel([{ left: 85, right: 100 }, { left: 10, right: 100 }], 'Still going', 300), 'below');
});

test('every placement keeps the label on the track and off the bars', () => {
  for (const trackPx of [200, 300, 440, 640]) {
    for (let left = 0; left <= 90; left += 7) {
      for (let right = left + 2; right <= 100; right += 9) {
        for (const label of ['Never given up', 'Sanctions, then a deal, 2003', 'No known cause, 1962 and 1987']) {
          const bars = [{ left, right }];
          const width = endLabelWidth(label, trackPx);
          const place = placeEndLabel(bars, label, trackPx);
          const span = place === 'right' ? [right, right + width] : place === 'inside' ? [right - width, right] : place === 'left' ? [left - width, left] : null;
          if (!span) continue;
          assert.ok(span[0] >= -1e-9 && span[1] <= 100 + 1e-9, `${label} ${place} at ${trackPx}px stays on the track`);
          if (place !== 'inside') assert.ok(span[1] <= left + 1e-9 || span[0] >= right - 1e-9, `${label} ${place} stays off the bar`);
        }
      }
    }
  }
});

test('a label is placed for each track width, narrowest first', () => {
  // Libya, 1970 to 2003: a line of its own on a phone, at the bar's end where the bar is long enough to hold it.
  assert.deepEqual(placeEndLabels([{ left: 30, right: 72 }], 'Sanctions, then a deal, 2003'), ['below', 'below', 'below', 'inside']);
  // A short bar early on the axis: below on a phone, beside the bar from 300px.
  assert.deepEqual(placeEndLabels([{ left: 10, right: 40 }], 'Signed the NPT, 1968'), ['below', 'right', 'right', 'right']);
});

test('outcomes are counted by category, most first, with uncounted rows apart', () => {
  const rows = [
    { label: 'South Africa', outcome: { category: 'new-rulers' } },
    { label: 'South Korea', outcome: { category: 'ally-pressure' } },
    { label: 'Brazil', outcome: { category: 'new-rulers' } },
    { label: 'Iraq', outcome: { category: 'lost-war' } },
    { label: 'Iran', outcome: {} },
  ];
  const { counts, uncounted } = countOutcomes(rows, ['program', 'ally-pressure', 'new-rulers', 'lost-war']);
  assert.deepEqual(counts, [
    { category: 'new-rulers', rows: ['South Africa', 'Brazil'] },
    { category: 'ally-pressure', rows: ['South Korea'] },
    { category: 'lost-war', rows: ['Iraq'] },
  ]);
  assert.deepEqual(uncounted.map(r => r.label), ['Iran']);
});
