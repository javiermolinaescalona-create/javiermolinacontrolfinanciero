const {
  extractSectionId,
  getNavSectionIds,
  getActiveSection,
  calculateScrollTarget,
  validateNavLinks
} = require('../src/navigation');

describe('extractSectionId', () => {
  test('extracts ID from valid hash link', () => {
    expect(extractSectionId('#servicios')).toBe('servicios');
  });

  test('extracts ID from hash link with multiple words', () => {
    expect(extractSectionId('#sobre-mi')).toBe('sobre-mi');
  });

  test('returns null for empty hash', () => {
    expect(extractSectionId('#')).toBeNull();
  });

  test('returns null for empty string', () => {
    expect(extractSectionId('')).toBeNull();
  });

  test('returns null for non-hash link', () => {
    expect(extractSectionId('servicios')).toBeNull();
  });

  test('returns null for null input', () => {
    expect(extractSectionId(null)).toBeNull();
  });

  test('returns null for undefined input', () => {
    expect(extractSectionId(undefined)).toBeNull();
  });

  test('returns null for number input', () => {
    expect(extractSectionId(42)).toBeNull();
  });

  test('trims whitespace before parsing', () => {
    expect(extractSectionId('  #contacto  ')).toBe('contacto');
  });
});

describe('getNavSectionIds', () => {
  function makeLink(href) {
    return { getAttribute: (attr) => (attr === 'href' ? href : null) };
  }

  test('returns IDs from valid nav links', () => {
    const links = [
      makeLink('#valor'),
      makeLink('#servicios'),
      makeLink('#contacto')
    ];
    expect(getNavSectionIds(links)).toEqual(['valor', 'servicios', 'contacto']);
  });

  test('filters out invalid links', () => {
    const links = [
      makeLink('#valor'),
      makeLink(''),
      makeLink('#contacto'),
      makeLink(null)
    ];
    expect(getNavSectionIds(links)).toEqual(['valor', 'contacto']);
  });

  test('returns empty array for empty input', () => {
    expect(getNavSectionIds([])).toEqual([]);
  });

  test('returns empty array for non-array input', () => {
    expect(getNavSectionIds(null)).toEqual([]);
    expect(getNavSectionIds('not an array')).toEqual([]);
  });

  test('handles links without getAttribute method', () => {
    const links = [{ href: '#valor' }, makeLink('#servicios')];
    expect(getNavSectionIds(links)).toEqual(['servicios']);
  });
});

describe('getActiveSection', () => {
  const sections = [
    { id: 'valor', offsetTop: 100 },
    { id: 'servicios', offsetTop: 500 },
    { id: 'contacto', offsetTop: 1000 }
  ];

  test('returns first section when scroll equals its activation threshold', () => {
    // scrollPosition 0 >= offsetTop 100 - offset 100 = 0 → matches "valor"
    expect(getActiveSection(sections, 0, 100)).toBe('valor');
  });

  test('returns null when scroll is before any section activation threshold', () => {
    expect(getActiveSection(sections, 0, 50)).toBeNull();
  });

  test('returns first section when scrolled to it', () => {
    expect(getActiveSection(sections, 50, 100)).toBe('valor');
  });

  test('returns middle section when scrolled to it', () => {
    expect(getActiveSection(sections, 450, 100)).toBe('servicios');
  });

  test('returns last section when scrolled past it', () => {
    expect(getActiveSection(sections, 1200, 100)).toBe('contacto');
  });

  test('uses default offset of 100', () => {
    expect(getActiveSection(sections, 50)).toBe('valor');
  });

  test('respects custom offset', () => {
    // offset 50: activation at 100-50=50, scrollPosition 49 < 50 → null
    expect(getActiveSection(sections, 49, 50)).toBeNull();
    // scrollPosition 50 >= 50 → matches
    expect(getActiveSection(sections, 50, 50)).toBe('valor');
  });

  test('returns null for empty sections array', () => {
    expect(getActiveSection([], 500)).toBeNull();
  });

  test('returns null for null input', () => {
    expect(getActiveSection(null, 500)).toBeNull();
  });

  test('skips sections with missing offsetTop', () => {
    const badSections = [
      { id: 'a' },
      { id: 'b', offsetTop: 200 }
    ];
    expect(getActiveSection(badSections, 150, 100)).toBe('b');
  });
});

describe('calculateScrollTarget', () => {
  test('subtracts navbar height from section top', () => {
    expect(calculateScrollTarget(500, 70)).toBe(430);
  });

  test('uses default navbar height of 70', () => {
    expect(calculateScrollTarget(500)).toBe(430);
  });

  test('returns 0 when result would be negative', () => {
    expect(calculateScrollTarget(30, 70)).toBe(0);
  });

  test('returns 0 for NaN input', () => {
    expect(calculateScrollTarget(NaN)).toBe(0);
  });

  test('returns 0 for non-number input', () => {
    expect(calculateScrollTarget('hello')).toBe(0);
  });

  test('handles zero section top', () => {
    expect(calculateScrollTarget(0, 70)).toBe(0);
  });

  test('handles zero navbar height', () => {
    expect(calculateScrollTarget(500, 0)).toBe(500);
  });
});

describe('validateNavLinks', () => {
  test('returns valid when all links have matching sections', () => {
    const result = validateNavLinks(
      ['valor', 'servicios', 'contacto'],
      ['valor', 'servicios', 'dashboards', 'contacto']
    );
    expect(result.valid).toBe(true);
    expect(result.missing).toEqual([]);
  });

  test('returns invalid with missing sections', () => {
    const result = validateNavLinks(
      ['valor', 'servicios', 'missing'],
      ['valor', 'servicios']
    );
    expect(result.valid).toBe(false);
    expect(result.missing).toEqual(['missing']);
  });

  test('returns multiple missing sections', () => {
    const result = validateNavLinks(
      ['a', 'b', 'c'],
      ['b']
    );
    expect(result.valid).toBe(false);
    expect(result.missing).toEqual(['a', 'c']);
  });

  test('returns valid for null linkIds', () => {
    expect(validateNavLinks(null, ['a'])).toEqual({ valid: true, missing: [] });
  });

  test('returns invalid when sectionIds is null', () => {
    const result = validateNavLinks(['a', 'b'], null);
    expect(result.valid).toBe(false);
    expect(result.missing).toEqual(['a', 'b']);
  });

  test('returns valid for empty linkIds', () => {
    expect(validateNavLinks([], ['a'])).toEqual({ valid: true, missing: [] });
  });
});
