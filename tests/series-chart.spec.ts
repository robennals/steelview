import type { Page } from '@playwright/test';
import { test, expect } from './hydrated-test';
import { openChart, openViewpoint } from './topic-rows';

// Depends on authored uk-immigration content: the chart `uk-migration` is the
// ONS 1964–2025 series, with two readings (people, share of population) and
// three annotated breaks.

const UK_MIGRATION = 'uk-migration';

test('the chart marks the breaks rather than smoothing them', async ({ page }) => {
  const chart = await openChart(page, UK_MIGRATION, 'people');
  // The range is the whole series', said once in the chart's More panel under its title.
  await expect(page.locator(`[id="${UK_MIGRATION}--chart-${UK_MIGRATION}"] .sv-chart__range`)).toContainText('Full published range: 1964–2025');

  // Three definitional breaks, each marked on the plot as a measurement change.
  const visiblePlot = chart.locator('.sv-chart__svg:visible').first();
  await expect(visiblePlot.locator('.sv-chart__marker-line[data-kind="method"]')).toHaveCount(3);
  // A line crossing a break is cut and bridged, never drawn straight through.
  await expect(visiblePlot.locator('.sv-chart__bridge').first()).toBeAttached();
});

// Depends on authored us-iran-war content: the series of Iran's enriched-uranium
// stock carries dated events, the first the UN sanctions in force in 2007,
// some of them close enough to share a marker.
const NUCLEAR = ['irans-enriched-uranium-stock', 'irans-enriched-uranium-stock', '/topics/us-iran-war'] as const;
const markersOn = (page: Page) => page.locator('dialog.sv-modal .sv-markers:visible button.sv-markers__marker');
const openCard = (page: Page) => page.locator('.sv-marker-card:popover-open');

test('events stay out of the way until a number is chosen, and then show one at a time', async ({ page }) => {
  await openChart(page, ...NUCLEAR);
  await expect(markersOn(page).first()).toBeVisible();
  await expect(openCard(page)).toHaveCount(0);
  await expect(page.locator('.sv-marker-card').first()).toBeHidden();

  await markersOn(page).first().click();
  await expect(openCard(page)).toHaveCount(1);
  await expect(openCard(page)).toContainText('UN sanctions in force');

  await markersOn(page).nth(3).click();
  await expect(openCard(page)).toHaveCount(1);
  await expect(openCard(page)).not.toContainText('UN sanctions in force');

  await page.keyboard.press('Escape');
  await expect(openCard(page)).toHaveCount(0);
});

test('choosing a number moves nothing on the page', async ({ page }) => {
  await openChart(page, ...NUCLEAR);
  const marker = markersOn(page).nth(1);
  await marker.scrollIntoViewIfNeeded();
  const address = page.url();
  const scroll = () => page.evaluate(() => [...document.querySelectorAll('*')].map(el => el.scrollTop).filter(Boolean).concat(window.scrollY).join());
  const before = await scroll();
  const box = await marker.boundingBox();
  await marker.click();
  await expect(openCard(page)).toHaveCount(1);
  expect(await scroll()).toBe(before);
  expect(await marker.boundingBox()).toEqual(box);
  expect(page.url()).toBe(address);
});

test('the chosen marker\'s dotted line lights up, and its card stays beside the markers', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1100 });
  await openChart(page, ...NUCLEAR);
  const single = markersOn(page).filter({ hasNotText: '–' }).nth(1);
  await single.scrollIntoViewIfNeeded();
  await single.click();
  await expect(page.locator('.sv-chart__svg:visible .sv-chart__marker-line[data-marker-shown]')).toHaveCount(1);
  const lane = page.locator('.sv-markers:visible').first();
  const gap = async () => (await openCard(page).boundingBox())!.y - (await lane.boundingBox())!.y;
  const placed = await gap();
  expect(placed).toBeGreaterThanOrEqual((await lane.boundingBox())!.height);
  // The card follows its marker as the page scrolls.
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect.poll(gap).toBeCloseTo(placed, 0);
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-marker-shown]')).toHaveCount(0);
});

test('every marker sits exactly under its dotted line, or a group\'s between its lines, at both widths', async ({ page }) => {
  await openChart(page, ...NUCLEAR);
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(markersOn(page).first()).toBeVisible();
    const misses = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.sv-chart__frame .sv-markers__marker')]
      .filter(el => el.getClientRects().length > 0)
      .map(el => {
        const marker = el.getBoundingClientRect();
        const centre = marker.left + marker.width / 2;
        const lines = el.dataset.markerLine!.split(' ').map(n => el.closest('.sv-chart__frame')!.querySelector(`line[data-marker-line="${n}"]`)!.getBoundingClientRect().left);
        // A wide marker at the chart's edge is moved in until it fits.
        const frame = el.closest('.sv-chart__frame')!.getBoundingClientRect();
        if (marker.left <= frame.left + 1 || marker.right >= frame.right - 1) return 0;
        // How far the marker's centre is outside the span of its lines.
        return Math.max(0, Math.min(...lines) - centre, centre - Math.max(...lines));
      }));
    expect(misses.length).toBeGreaterThan(0);
    expect(Math.max(...misses)).toBeLessThan(1);
  }
});

test('markers that would collide are one marker, offering a choice, in a single row', async ({ page }) => {
  await openChart(page, ...NUCLEAR);
  await expect(markersOn(page).first()).toBeVisible();
  const lanes = await page.locator('.sv-markers:visible').evaluateAll(all => all.map(lane => lane.getBoundingClientRect().height));
  expect(new Set(lanes).size).toBe(1);
  const group = markersOn(page).filter({ hasText: '–' }).first();
  await group.scrollIntoViewIfNeeded();
  await group.click();
  const choices = openCard(page).locator('.sv-marker-choice');
  expect(await choices.count()).toBeGreaterThan(1);
  await expect(openCard(page).locator('.sv-marker-choice[open]')).toHaveCount(0);
  const lit = page.locator('.sv-chart__svg:visible .sv-chart__marker-line[data-marker-shown]');
  await expect(lit).toHaveCount(await choices.count());
  await choices.nth(1).locator('summary').click();
  await expect(openCard(page).locator('.sv-marker-choice[open]')).toHaveCount(1);
  await expect(lit).toHaveCount(1);
  await choices.nth(0).locator('summary').click();
  await expect(choices.nth(1)).not.toHaveAttribute('open');
  await expect(lit).toHaveCount(1);
});

test('a focus-window chart keeps its plot, with its markers under it', async ({ page }) => {
  const chart = await openChart(page, 'iran-oil-exports-2026', 'iran-oil-exports-2026', '/topics/us-iran-war');
  const frame = chart.locator('[data-focus-view="window"] .sv-chart__frame:visible').first();
  await expect(frame).toBeVisible();
  expect((await frame.boundingBox())!.width).toBeGreaterThan(400);
});

test('a measurement change opens the same way, named as what it is', async ({ page }) => {
  const chart = await openChart(page, UK_MIGRATION, UK_MIGRATION);
  const marker = chart.locator('.sv-markers:visible button.sv-markers__marker[data-kind="method"]').first();
  await marker.click();
  await expect(openCard(page)).toHaveAttribute('data-kind', 'method');
  await expect(openCard(page)).toContainText('Measurement change');
  await expect(openCard(page).locator('a').first()).toHaveAttribute('href', /.+/);
});

// Depends on authored uk-asylum content: the waiting chart's change of casework
// system in 2023 is the Home Office's, so it names only the initial-decision
// line; the tribunal's appeals line, from the Ministry of Justice, is not dashed.
test('a measurement change dashes only the lines it changed, each dash ends in its numbered square, and the key says what a dash means', async ({ page }) => {
  const chart = await openChart(page, 'waiting-for-an-asylum-decision-or-appeal', 'queue', '/topics/uk-asylum');
  const plot = chart.locator('.sv-chart__svg:visible').first();
  await expect(plot.locator('[data-series="People awaiting an initial decision"] .sv-chart__bridge')).toHaveCount(1);
  await expect(plot.locator('[data-series="Asylum and protection appeals open at the tribunal"] .sv-chart__bridge')).toHaveCount(0);
  await expect(plot.locator('.sv-chart__break-marker')).toHaveCount(1);
  await expect(plot.locator('.sv-chart__break-marker text')).toHaveText('1');
  await expect(chart.locator('.sv-marker-key').filter({ visible: true }).first()).toContainText('a line is dashed across one');
});

// Depends on authored us-vote-by-mail content: the late-ballot share is one line of five values.
test('a sparse line has a dot on every value', async ({ page }) => {
  const chart = await openChart(page, 'late-share-series', 'late-share', '/topics/us-vote-by-mail');
  const plot = chart.locator('.sv-chart__svg:visible').first();
  // An end marker on the last value, and a dot on each of the four before it.
  await expect(plot.locator('.sv-chart__end')).toHaveCount(1);
  await expect(plot.locator('.sv-chart__dot')).toHaveCount(4);
});

// Depends on authored us-iran-war content: Leave now's ship-crossings card
// names "War begins" above its plot, joined to its date by a leader, and A
// checked deal's inspectors card, a period timeline, lists "Iraq reactor
// bombed" under its event lane.
test('a card names the events its point rests on, with no click needed', async ({ page }) => {
  await page.goto('/topics/us-iran-war');
  const leave = await openViewpoint(page, 'leave-now');
  const name = leave.locator('.sv-deck__card .sv-chart__event-name', { hasText: 'War begins' }).first();
  await expect(name).toBeAttached();
  await expect(name.locator('.sv-chart__event-leader')).toHaveCount(1);
  const deal = await openViewpoint(page, 'deal-now');
  await expect(deal.locator('.sv-deck__card .sv-periods__event-key').first()).toContainText('Iraq reactor bombed');
});

// Depends on authored us-iran-war content: Stay out's freedom chart marks three
// spells of US pressure, and a phone has no room to name them all.
test('a phone shades every spell on a card, even one it has no room to name', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/topics/us-iran-war');
  const stay = await openViewpoint(page, 'stay-out');
  const plot = stay.locator('.sv-chart__svg[data-variant="narrow"]', { has: page.locator('.sv-chart__event-name', { hasText: 'Axis of evil' }) }).first();
  await expect(plot).toBeAttached();
  await expect(plot.locator('.sv-chart__event-span')).toHaveCount(3);
  await expect(plot.locator('.sv-chart__event-name', { hasText: 'Sanctions' })).toHaveCount(0);
});

// Depends on authored uk-immigration content: the uk-migration table has
// three lines (immigration, emigration, net migration), one more than a phone has room for.
test('a table with more columns than a phone has room for leaves the last out, and each row opens to list it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const chart = await openChart(page, UK_MIGRATION, 'people');
  await chart.getByRole('button', { name: 'Table', exact: true }).filter({ visible: true }).first().click();
  const box = chart.locator('.sv-fit-table__frame').filter({ visible: true });
  await expect(box.locator('thead th')).toHaveText(['Year', 'Immigration', 'Emigration']);
  await expect(chart.locator('.sv-row-detail__hint').filter({ visible: true })).toHaveText('One more column at this width: select a row to see it');
  expect(await box.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await box.getByRole('button', { name: '1964' }).click();
  await expect(box.locator('.sv-fit-table__detail dt')).toHaveText('Net migration');
  await expect(box.locator('.sv-fit-table__detail dd')).toHaveText('−60,000');

  await box.getByRole('button', { name: '1964' }).click();
  await expect(box.locator('.sv-fit-table__detail')).toHaveCount(0);

  // With room, every column is back, and nothing needs opening.
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(box.locator('thead th')).toHaveCount(4);
  await expect(chart.locator('.sv-row-detail__hint').filter({ visible: true })).toHaveCount(0);
});

// Depends on authored us-iran-war content: the Force viewpoint's card on
// what ended past nuclear programs counts the states by what came before they
// stopped, with Iran named under the counts, and its timeline gives each state
// a summary line that opens, with its detail and sources, when the row is selected.
const ENDED = 'what-ended-nuclear-programmes';
const LIBYA_SUMMARY = 'Gave up its program in 2003, after 17 years of tightened US sanctions, seven under UN sanctions, and a US offer to lift its sanctions in return.';

test('a collection of past cases is counted first, and each case opens to its summary in full', async ({ page }) => {
  await page.goto('/topics/us-iran-war');
  const nuclear = await openViewpoint(page, 'nuclear');
  const card = nuclear.locator('.sv-deck__card .sv-periods-count').filter({ visible: true });
  await expect(card.locator('.sv-periods-count__row[data-category="new-rulers"]')).toContainText('Brazil, Argentina');
  await expect(card.locator('.sv-periods-count__other[data-row="Iran"]')).toContainText('Never given up');

  const chart = await openChart(page, ENDED, ENDED, '/topics/us-iran-war');
  await expect(chart.getByRole('button', { name: 'Why they stopped' })).toHaveAttribute('aria-pressed', 'true');
  await expect(chart.locator('.sv-periods-count__row[data-category="us-protection"] .sv-periods-count__value')).toHaveText('3');

  await chart.getByRole('button', { name: 'Timeline' }).click();
  await expect(chart.locator('.sv-row-detail__hint').filter({ visible: true })).toHaveText('Select a row for its details');
  const libya = chart.locator('li[data-row="Libya"]');
  // A row is its name and bars: the summary waits until the row is opened.
  await expect(libya.locator('.sv-periods__row-summary')).toHaveCount(0);
  const summary = libya.locator('.sv-periods__detail-summary');
  await expect(summary).toBeHidden();
  await libya.locator('summary').click();
  await expect(summary).toHaveText(LIBYA_SUMMARY);
  // Never cut short: the line wraps rather than ending in an ellipsis.
  expect(await summary.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  const detail = libya.locator('.sv-row-detail__body');
  await expect(detail).toContainText('Gaddafi gave up');
  await expect(detail.locator('.sv-periods__detail-sources a')).toHaveCount(3);
});

test('the past cases\' table is one line a period that fits a phone, each row opening to its words in full', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const chart = await openChart(page, ENDED, ENDED, '/topics/us-iran-war');
  await chart.getByRole('button', { name: 'Table' }).click();
  const table = chart.locator('table.sv-periods__table');
  await expect(table).toBeVisible();
  // No line under a state's name: every row is one line high.
  await expect(table.locator('.sv-periods__table-summary')).toHaveCount(0);
  const heights = await table.locator('tbody tr').evaluateAll(rows => rows.map(row => row.getBoundingClientRect().height));
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(2);
  // Never sideways: the table fits its box.
  const box = chart.locator('.sv-fit-table__frame').filter({ visible: true });
  expect(await box.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);

  // A state's first row opens to its summary and detail, and every cut cell shows whole.
  const libya = table.locator('tbody tr[data-row="Libya"]').first();
  const toggle = libya.getByRole('button', { name: 'Libya' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const opened = table.locator('.sv-fit-table__detail');
  await expect(opened).toContainText(LIBYA_SUMMARY);
  await expect(opened).toContainText('Gaddafi gave up');
  await expect(libya.locator('[data-kind="text"]').first()).toHaveCSS('white-space', 'normal');
  expect(await box.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);

  // A row cut short with no detail opens too, showing its text whole: Taiwan's second period, "Exploring again".
  const again = table.locator('tbody tr[data-row="Taiwan"]').nth(1);
  const period = again.locator('td[data-kind="text"]');
  expect(await period.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
  await period.click();
  await expect(again.getByRole('button', { name: 'Taiwan' })).toHaveAttribute('aria-expanded', 'true');
  expect(await period.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(period).toHaveText('Exploring again');
  await toggle.click();
  await expect(opened).toHaveCount(0);
});

// Depends on authored us-iran-war content: the enriched-uranium chart's
// "By enrichment level" reading is drawn as three stacked panels (the total,
// 20% and 60%), each on its own scale.
test('a reading drawn as panels stacks them under one time axis, and the reader can choose which to show', async ({ page }) => {
  const reading = await openChart(page, 'irans-enriched-uranium-stock', 'by-level', '/topics/us-iran-war');
  const plot = reading.locator('.sv-chart__svg:visible').first();
  await expect(plot.locator('.sv-chart__panel')).toHaveCount(3);
  await expect(plot.locator('.sv-chart__panel-title')).toHaveText(['Total, all levels', 'Enriched to 20%', 'Enriched to 60%']);
  // Each panel writes its own maximum, so the scales are not read as one.
  await expect(plot.locator('.sv-chart__tick[data-max]')).toHaveText(['10,000 kg', '1,000 kg', '600 kg']);
  // The panel titles say what each line is, so there is no key.
  await expect(reading.locator('.sv-chart__legend').filter({ visible: true })).toHaveCount(0);
  // One time axis: the years are written once, under the last panel.
  const years = await plot.locator('.sv-chart__tick[text-anchor="middle"]').allTextContents();
  expect(years.filter(year => year === '2020')).toHaveLength(1);

  await reading.getByRole('button', { name: 'Enriched to 60%', exact: true }).click();
  const chosen = reading.locator('.sv-chart__svg:visible').first();
  await expect(chosen.locator('.sv-chart__panel-title')).toHaveText(['Enriched to 60%']);
  await reading.getByRole('button', { name: 'Show all' }).click();
  await expect(reading.locator('.sv-chart__svg:visible').first().locator('.sv-chart__panel')).toHaveCount(3);
});
