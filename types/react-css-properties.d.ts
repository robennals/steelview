import 'react';

// Custom properties the components set inline. React's CSSProperties has no
// entry for arbitrary `--*` names, so each one is declared here rather than
// cast past at the call site.
declare module 'react' {
  interface CSSProperties {
    /** Number of positions in a crux; `.sv-positions` sizes its grid from it. */
    '--sv-position-count'?: number;
    /** Number of rows in a bar chart; `.sv-bars__rows` caps its height from it. */
    '--sv-row-count'?: number;

    // Fact-report library (components/report).
    /** Bar rows: label and value column widths, and the number of bars in a grouped row. */
    '--sv-bars-label'?: string;
    '--sv-bars-value'?: string;
    '--sv-bars-count'?: number;
    /** Bar rows: one measure's column among a dumbbell's figures, and where a figure's bar stops (0 to 1). */
    '--sv-bars-value-each'?: string;
    '--sv-bar-end'?: number;
    /** Bar rows: a bar's, dumbbell dot's or series mark's fill, by series. */
    '--sv-bar-fill'?: string;
    /** Event strip: plot insets that line it up with the chart above, and marker stacking. */
    '--sv-frame-ratio'?: number;
    '--sv-lane-levels'?: number;
    '--sv-strip-levels'?: number;
    '--sv-strip-level'?: number;
    /** Period timeline: the category colour of a span or legend swatch. */
    '--sv-period-color'?: string;
    /** Timeline: the category colour of an event marker. */
    '--sv-timeline-color'?: string;
    /** Timeline axis: how many levels its markers stack to, and the level of one marker. */
    '--sv-axis-levels'?: number;
    '--sv-level'?: number;
    /** Composition bars: the column a compact row's total sits in. */
    '--sv-composition-total'?: string;
    /** Estimate rows: the column their figures sit in. */
    '--sv-estimates-value'?: string;
    /** Tile map: grid dimensions. */
    '--sv-tile-cols'?: number;
    '--sv-tile-rows'?: number;
    /** Real-shape map: the pattern an area's category takes in print and high contrast. */
    '--sv-cat-pattern'?: string;
    /** Map legend: number of colour steps. */
    '--sv-steps'?: number;
  }
}
