const {
  shouldElementBeVisible,
  getFadeInClasses,
  calculateStaggerDelay,
  buildAnimationDelayStyle,
  getVisibleElementIndices
} = require('../src/animations');

describe('shouldElementBeVisible', () => {
  test('returns true when element is above threshold line', () => {
    expect(shouldElementBeVisible({ top: 500, bottom: 600 }, 800, 0.8)).toBe(true);
  });

  test('returns false when element is below threshold line', () => {
    expect(shouldElementBeVisible({ top: 700, bottom: 800 }, 800, 0.8)).toBe(false);
  });

  test('returns true when element is exactly at threshold', () => {
    // 800 * 0.8 = 640, top = 639 < 640 → true
    expect(shouldElementBeVisible({ top: 639, bottom: 800 }, 800, 0.8)).toBe(true);
  });

  test('returns false when element top equals threshold', () => {
    // 800 * 0.8 = 640, top = 640 is NOT < 640 → false
    expect(shouldElementBeVisible({ top: 640, bottom: 800 }, 800, 0.8)).toBe(false);
  });

  test('uses default threshold of 0.8', () => {
    expect(shouldElementBeVisible({ top: 500, bottom: 600 }, 800)).toBe(true);
    expect(shouldElementBeVisible({ top: 700, bottom: 800 }, 800)).toBe(false);
  });

  test('returns false for null elementRect', () => {
    expect(shouldElementBeVisible(null, 800)).toBe(false);
  });

  test('returns false for elementRect without top property', () => {
    expect(shouldElementBeVisible({ bottom: 600 }, 800)).toBe(false);
  });

  test('returns false for zero viewport height', () => {
    expect(shouldElementBeVisible({ top: 100, bottom: 200 }, 0)).toBe(false);
  });

  test('returns false for negative viewport height', () => {
    expect(shouldElementBeVisible({ top: 100, bottom: 200 }, -100)).toBe(false);
  });

  test('resets invalid threshold to 0.8', () => {
    // threshold -1 → reset to 0.8, 800 * 0.8 = 640
    expect(shouldElementBeVisible({ top: 500, bottom: 600 }, 800, -1)).toBe(true);
    // threshold 1.5 → reset to 0.8
    expect(shouldElementBeVisible({ top: 500, bottom: 600 }, 800, 1.5)).toBe(true);
  });

  test('handles threshold of 0', () => {
    // threshold 0 → reset to 0.8 (since 0 < 0 is false but 0 is not < 0)
    // Actually: 0 < 0 is false, 0 > 1 is false, so threshold stays 0
    // 800 * 0 = 0, top must be < 0 → false
    expect(shouldElementBeVisible({ top: 0, bottom: 100 }, 800, 0)).toBe(false);
  });

  test('handles threshold of 1', () => {
    // 800 * 1 = 800, top = 799 < 800 → true
    expect(shouldElementBeVisible({ top: 799, bottom: 900 }, 800, 1)).toBe(true);
  });
});

describe('getFadeInClasses', () => {
  test('returns visible classes when element is visible', () => {
    expect(getFadeInClasses(true)).toEqual(['fade-in', 'visible']);
  });

  test('returns only fade-in class when not visible', () => {
    expect(getFadeInClasses(false)).toEqual(['fade-in']);
  });
});

describe('calculateStaggerDelay', () => {
  test('calculates delay for index 0', () => {
    expect(calculateStaggerDelay(0, 100, 500)).toBe(0);
  });

  test('calculates delay for index 3', () => {
    expect(calculateStaggerDelay(3, 100, 500)).toBe(300);
  });

  test('caps delay at maxDelay', () => {
    expect(calculateStaggerDelay(10, 100, 500)).toBe(500);
  });

  test('uses default baseDelay of 100', () => {
    expect(calculateStaggerDelay(2)).toBe(200);
  });

  test('uses default maxDelay of 500', () => {
    expect(calculateStaggerDelay(10)).toBe(500);
  });

  test('returns 0 for negative index', () => {
    expect(calculateStaggerDelay(-1, 100, 500)).toBe(0);
  });

  test('returns 0 for non-number index', () => {
    expect(calculateStaggerDelay('abc', 100, 500)).toBe(0);
  });

  test('handles negative baseDelay by clamping to 0', () => {
    expect(calculateStaggerDelay(3, -10, 500)).toBe(0);
  });

  test('handles negative maxDelay by clamping to 0', () => {
    expect(calculateStaggerDelay(3, 100, -10)).toBe(0);
  });
});

describe('buildAnimationDelayStyle', () => {
  test('builds correct style string', () => {
    expect(buildAnimationDelayStyle(200)).toBe('animation-delay: 200ms;');
  });

  test('builds style for 0ms delay', () => {
    expect(buildAnimationDelayStyle(0)).toBe('animation-delay: 0ms;');
  });

  test('returns empty string for negative delay', () => {
    expect(buildAnimationDelayStyle(-100)).toBe('');
  });

  test('returns empty string for NaN', () => {
    expect(buildAnimationDelayStyle(NaN)).toBe('');
  });

  test('returns empty string for non-number', () => {
    expect(buildAnimationDelayStyle('fast')).toBe('');
  });
});

describe('getVisibleElementIndices', () => {
  function makeElement(top) {
    return {
      getBoundingClientRect: () => ({ top, bottom: top + 100 })
    };
  }

  test('returns indices of visible elements', () => {
    const elements = [
      makeElement(100),   // visible (100 < 640)
      makeElement(500),   // visible (500 < 640)
      makeElement(700),   // not visible (700 >= 640)
      makeElement(900)    // not visible
    ];
    expect(getVisibleElementIndices(elements, 800, 0.8)).toEqual([0, 1]);
  });

  test('returns empty array for non-array input', () => {
    expect(getVisibleElementIndices(null, 800)).toEqual([]);
  });

  test('returns empty array when no elements are visible', () => {
    const elements = [makeElement(800), makeElement(900)];
    expect(getVisibleElementIndices(elements, 800, 0.8)).toEqual([]);
  });

  test('returns all indices when all elements are visible', () => {
    const elements = [makeElement(100), makeElement(200), makeElement(300)];
    expect(getVisibleElementIndices(elements, 800, 0.8)).toEqual([0, 1, 2]);
  });

  test('skips elements without getBoundingClientRect', () => {
    const elements = [
      makeElement(100),
      { notAValidElement: true },
      makeElement(200)
    ];
    expect(getVisibleElementIndices(elements, 800, 0.8)).toEqual([0, 2]);
  });

  test('uses default threshold of 0.8', () => {
    const elements = [makeElement(639), makeElement(641)];
    // 800 * 0.8 = 640: 639 < 640 → visible, 641 >= 640 → not visible
    expect(getVisibleElementIndices(elements, 800)).toEqual([0]);
  });
});
