/**
 * Animation utilities for fade-in scroll effects.
 */

/**
 * Determines whether an element should be made visible based on its
 * position relative to the viewport.
 * @param {{ top: number, bottom: number }} elementRect - bounding rect
 * @param {number} viewportHeight - window inner height
 * @param {number} [threshold=0.8] - fraction of viewport height to trigger
 * @returns {boolean}
 */
function shouldElementBeVisible(elementRect, viewportHeight, threshold) {
  if (!elementRect || typeof elementRect.top !== 'number') return false;
  if (typeof viewportHeight !== 'number' || viewportHeight <= 0) return false;
  if (typeof threshold === 'undefined') threshold = 0.8;
  if (threshold < 0 || threshold > 1) threshold = 0.8;

  return elementRect.top < viewportHeight * threshold;
}

/**
 * Returns the CSS class list that should be applied to an element
 * to trigger the fade-in animation.
 * @param {boolean} isVisible
 * @returns {string[]}
 */
function getFadeInClasses(isVisible) {
  if (isVisible) {
    return ['fade-in', 'visible'];
  }
  return ['fade-in'];
}

/**
 * Calculates animation delay for staggered animations.
 * @param {number} index - element index in the list
 * @param {number} [baseDelay=100] - base delay in ms
 * @param {number} [maxDelay=500] - maximum delay in ms
 * @returns {number} delay in ms
 */
function calculateStaggerDelay(index, baseDelay, maxDelay) {
  if (typeof index !== 'number' || index < 0) return 0;
  if (typeof baseDelay === 'undefined') baseDelay = 100;
  if (typeof maxDelay === 'undefined') maxDelay = 500;
  if (baseDelay < 0) baseDelay = 0;
  if (maxDelay < 0) maxDelay = 0;

  var delay = index * baseDelay;
  return delay > maxDelay ? maxDelay : delay;
}

/**
 * Builds the inline style string for an animation delay.
 * @param {number} delayMs - delay in milliseconds
 * @returns {string} CSS style string, e.g. "animation-delay: 200ms;"
 */
function buildAnimationDelayStyle(delayMs) {
  if (typeof delayMs !== 'number' || delayMs < 0 || isNaN(delayMs)) {
    return '';
  }
  return 'animation-delay: ' + delayMs + 'ms;';
}

/**
 * Filters a list of elements, returning only those that are within
 * the visible area of the viewport.
 * @param {Array<{ getBoundingClientRect: function }>} elements
 * @param {number} viewportHeight
 * @param {number} [threshold=0.8]
 * @returns {number[]} indices of visible elements
 */
function getVisibleElementIndices(elements, viewportHeight, threshold) {
  if (!Array.isArray(elements)) return [];
  if (typeof threshold === 'undefined') threshold = 0.8;

  var indices = [];
  for (var i = 0; i < elements.length; i++) {
    var el = elements[i];
    if (el && typeof el.getBoundingClientRect === 'function') {
      var rect = el.getBoundingClientRect();
      if (shouldElementBeVisible(rect, viewportHeight, threshold)) {
        indices.push(i);
      }
    }
  }
  return indices;
}

module.exports = {
  shouldElementBeVisible,
  getFadeInClasses,
  calculateStaggerDelay,
  buildAnimationDelayStyle,
  getVisibleElementIndices
};
