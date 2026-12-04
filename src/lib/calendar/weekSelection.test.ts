import { describe, expect, it } from 'vitest';
import { weekCardAnchor, weeklyReportAnchor, weeklyReportBounds } from './weekSelection';

describe('calendar week card selection', () => {
  it('anchors the Oct 4–10 card to Oct 4, not today', () => {
    const d = weeklyReportAnchor(2026, 9, 4, new Date(2026, 9, 20));
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2026, 9, 4]);
  });
  it('anchors the partial Oct 1–3 card inside the viewed month', () => {
    expect(weekCardAnchor(2026, 9, 1).getDate()).toBe(1);
    expect(weekCardAnchor(2026, 9, 1).getMonth()).toBe(9);
  });
  it('without a selected week the Weekly button keeps using today clamped to the month', () => {
    expect(weeklyReportAnchor(2026, 1, null, new Date(2026, 2, 31)).getDate()).toBe(28);
  });
});

describe('weekly report date bounds', () => {
  it('keeps the toolbar report to seven days when its week starts in the previous month', () => {
    const { start, end } = weeklyReportBounds(new Date(2026, 11, 4));
    expect(start).toEqual(new Date(2026, 10, 29));
    expect(end).toEqual(new Date(2026, 11, 5));
  });

  it('matches the selected calendar row at both ends of the month', () => {
    expect(weeklyReportBounds(new Date(2026, 11, 1), { start: 1, end: 5 })).toEqual({
      start: new Date(2026, 11, 1), end: new Date(2026, 11, 5),
    });
    expect(weeklyReportBounds(new Date(2026, 11, 27), { start: 27, end: 31 })).toEqual({
      start: new Date(2026, 11, 27), end: new Date(2026, 11, 31),
    });
  });
});
