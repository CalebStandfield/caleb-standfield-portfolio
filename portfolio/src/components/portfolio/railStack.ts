// Places the rail's top-level boxes (clusters and standalone nodes) in one column. Each box wants to sit at its anchor plus its configured offset; when the box above it reaches further down, it moves down to sit GAP below that box instead. So section heights and node sizes can change without hand-retuning offsets in portfolio.config.ts, and boxes never overlap.

export const RAIL_GAP = 32; // px between stacked rail boxes

export interface RailItem {
  id: string;
  // top the config asks for: the stage anchor plus the item's offset
  desired: number;
}

// Returns the top for each item id. `heights` holds measured heights; an item not measured yet keeps its desired top.
export function stackRail(items: RailItem[], heights: Record<string, number>, gap = RAIL_GAP): Record<string, number> {
  const tops: Record<string, number> = {};
  let floor = -Infinity;
  for (const item of [...items].sort((a, b) => a.desired - b.desired)) {
    const top = Math.max(item.desired, floor);
    tops[item.id] = top;
    const height = heights[item.id];
    if (height !== undefined) floor = top + height + gap;
  }
  return tops;
}
