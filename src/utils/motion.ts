/**
 * Pure, framework-agnostic motion calculations for scroll tracking,
 * pointer spotlight/tilt, and elastic drag physics.
 */

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes normalized vertical scroll progress between 0 and 1.
 */
export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const scrollable = scrollHeight - viewportHeight;
  if (scrollable <= 0) {
    return 0;
  }
  return clamp(scrollTop / scrollable, 0, 1);
}

export interface TiltResult {
  rotateX: number;
  rotateY: number;
  spotX: number;
  spotY: number;
}

/**
 * Computes subtle 3D tilt angles (degrees) and spotlight percentages (0..100)
 * for a pointer inside a card's bounding box.
 */
export function computeCardTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxDeg = 2.6
): TiltResult {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 };
  }
  const normX = clamp(pointerX / width, 0, 1);
  const normY = clamp(pointerY / height, 0, 1);

  const rotateY = Math.round((normX - 0.5) * 2 * maxDeg * 100) / 100;
  const rotateX = Math.round((0.5 - normY) * 2 * maxDeg * 100) / 100;
  const spotX = Math.round(normX * 1000) / 10;
  const spotY = Math.round(normY * 1000) / 10;

  return { rotateX, rotateY, spotX, spotY };
}

/**
 * Computes smooth parallax offset inside a section based on viewport position.
 * Returns a value in [-maxOffset, maxOffset].
 */
export function computeParallaxOffset(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number,
  maxOffset = 28
): number {
  const totalTravel = viewportHeight + elementHeight;
  if (totalTravel <= 0) {
    return 0;
  }
  const progress = clamp((viewportHeight - elementTop) / totalTravel, 0, 1);
  return Math.round(((progress - 0.5) * 2 * maxOffset) * 10) / 10;
}

/**
 * Applies soft rubber-band resistance past a drag limit so edges feel elastic.
 */
export function applyElasticDrag(
  delta: number,
  limit: number,
  resistance = 0.28
): number {
  const safeLimit = Math.max(0, limit);
  if (Math.abs(delta) <= safeLimit) {
    return Math.round(delta * 10) / 10;
  }
  const sign = delta >= 0 ? 1 : -1;
  const overflow = Math.abs(delta) - safeLimit;
  const damped = safeLimit + overflow * resistance;
  return Math.round(sign * damped * 10) / 10;
}

/**
 * Picks the currently active navigation section ID given vertical scroll
 * positions (ordered top-to-bottom).
 */
export function resolveActiveSection(
  sections: Array<{ id: string; top: number }>,
  offsetThreshold = 140
): string {
  if (sections.length === 0) {
    return '';
  }
  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= offsetThreshold) {
      active = section.id;
    }
  }
  return active;
}
