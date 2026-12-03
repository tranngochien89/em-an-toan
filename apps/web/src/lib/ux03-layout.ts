/** Pure geometry helpers shared by the UX03 layout contract validator. */
export type Size = Readonly<{ width: number; height: number }>;
export type Point = Readonly<{ x: number; y: number }>;
export type Rect = Readonly<{ x: number; y: number; width: number; height: number }>;
export type Fit = Readonly<{ scale: number; offsetX: number; offsetY: number; width: number; height: number }>;

function positive(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label} must be finite and greater than zero`);
}

export function containFit(world: Size, viewport: Size): Fit {
  positive(world.width, 'world.width'); positive(world.height, 'world.height');
  positive(viewport.width, 'viewport.width'); positive(viewport.height, 'viewport.height');
  const scale = Math.min(viewport.width / world.width, viewport.height / world.height);
  const width = world.width * scale, height = world.height * scale;
  return { scale, width, height, offsetX: (viewport.width - width) / 2, offsetY: (viewport.height - height) / 2 };
}

export function worldToViewport(point: Point, fit: Fit): Point {
  return { x: point.x * fit.scale + fit.offsetX, y: point.y * fit.scale + fit.offsetY };
}

export function viewportToWorld(point: Point, fit: Fit): Point {
  return { x: (point.x - fit.offsetX) / fit.scale, y: (point.y - fit.offsetY) / fit.scale };
}

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function isInsideSafeBounds(rect: Rect, world: Size, margin: number): boolean {
  if (![rect.x, rect.y, rect.width, rect.height, margin].every(Number.isFinite) || rect.width <= 0 || rect.height <= 0 || margin < 0) return false;
  return rect.x >= margin && rect.y >= margin && rect.x + rect.width <= world.width - margin && rect.y + rect.height <= world.height - margin;
}

/** Keep native UI at 44 CSS px; compact layouts reflow into a list instead of shrinking targets. */
export function touchTargetPolicy(cssWidth: number, cssHeight: number): 'pass' | 'reflow' {
  return Number.isFinite(cssWidth) && Number.isFinite(cssHeight) && cssWidth >= 44 && cssHeight >= 44 ? 'pass' : 'reflow';
}

export function layoutMode(viewport: Size): 'landscape-stage' | 'compact-flow' | 'portrait-flow' {
  positive(viewport.width, 'viewport.width'); positive(viewport.height, 'viewport.height');
  if (viewport.width < viewport.height) return 'portrait-flow';
  if (viewport.width < 1024 || viewport.height < 560) return 'compact-flow';
  return 'landscape-stage';
}
