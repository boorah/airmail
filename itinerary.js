// airmail / itinerary.js: the journey's input. For now a hand-written list of 2026 legs; later a Google Maps Timeline
// export parsed in the browser into the same list of legs.
//
// Rule: one territory per state, in first-visit order; repeat visits are
// counted (extra marks on that state's postmark), never repeated land; a territory's length follows the time spent
// there (days when the timeline gives them; until then the visit count); home = the state with the most time.

export const LEGS_2026 = ['assam', 'bihar', 'assam', 'himachal', 'delhi', 'up', 'delhi', 'himachal', 'delhi', 'ladakh',
  'himachal', 'delhi', 'assam', 'delhi', 'himachal'];

/** legs: [{ state, days? }] or state ids -> [{ state, visits, days, firstLeg }] in first-visit order, and home. */
export function journeyFrom(legs) {
  const by = new Map();
  legs.forEach((l, i) => {
    const s = typeof l === 'string' ? l : l.state, d = typeof l === 'string' ? null : l.days ?? null;
    const e = by.get(s) || { state: s, visits: 0, days: 0, knownDays: true, firstLeg: i };
    e.visits++; if (d == null) e.knownDays = false; else e.days += d;
    by.set(s, e);
  });
  const stops = [...by.values()].sort((a, b) => a.firstLeg - b.firstLeg);
  const weight = (e) => (e.knownDays ? e.days : e.visits);
  const home = stops.reduce((a, b) => (weight(b) > weight(a) ? b : a)).state;
  return { stops, home, legs: legs.length };
}

/** A territory's length along the route, in world units, from its weight (visits or days). */
export function lengthFor(stop, all) {
  const w = (e) => (e.knownDays ? Math.sqrt(e.days) : e.visits);
  const max = Math.max(...all.map(w)), k = max > 0 ? w(stop) / max : 0.5;
  return Math.round(66 + 30 * k);
}
