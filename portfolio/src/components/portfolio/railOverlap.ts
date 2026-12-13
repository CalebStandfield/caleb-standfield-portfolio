// Dev-only guard for the rail's hand-tuned offsets (portfolio.config.ts). Section heights move the clusters and standalone nodes, so this warns in the console when two of them overlap or sit closer than MIN_GAP, instead of the overlap only showing up in a screenshot.

const MIN_GAP = 24; // px between any two top-level rail boxes

interface Box {
  id: string;
  rect: DOMRect;
}

// Clusters plus the nodes that sit outside any cluster.
function topLevelBoxes(rail: HTMLElement): Box[] {
  return [...rail.querySelectorAll<HTMLElement>("[data-system-cluster], [data-system-node]")]
    .filter((el) => el.matches("[data-system-cluster]") || !el.closest("[data-system-cluster]"))
    .map((el) => ({ id: el.dataset.systemCluster ?? el.dataset.systemNode ?? "?", rect: el.getBoundingClientRect() }));
}

export function warnRailOverlaps(rail: HTMLElement) {
  const boxes = topLevelBoxes(rail);
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].rect;
      const b = boxes[j].rect;
      const sideBySide = a.right <= b.left || b.right <= a.left;
      const gap = Math.max(b.top - a.bottom, a.top - b.bottom);
      if (!sideBySide && gap < MIN_GAP) {
        console.warn(`[rail] ${boxes[i].id} and ${boxes[j].id} are ${Math.round(gap)}px apart (min ${MIN_GAP}). Retune their offsets in portfolio.config.ts.`);
      }
    }
  }
}
