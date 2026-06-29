/**
 * Navigation module for smooth scrolling and active link management.
 */

/**
 * Extracts the section ID from a nav link's href attribute.
 * @param {string} href - e.g. "#servicios"
 * @returns {string|null} - e.g. "servicios", or null if invalid
 */
function extractSectionId(href) {
  if (typeof href !== 'string') return null;
  const trimmed = href.trim();
  if (!trimmed.startsWith('#') || trimmed.length < 2) return null;
  return trimmed.substring(1);
}

/**
 * Returns a list of valid section IDs from an array of nav link elements.
 * @param {Array<{ getAttribute: function }>} links - DOM-like link objects
 * @returns {string[]} - array of section IDs
 */
function getNavSectionIds(links) {
  if (!Array.isArray(links)) return [];
  return links
    .map(function (link) {
      var href = typeof link.getAttribute === 'function'
        ? link.getAttribute('href')
        : null;
      return extractSectionId(href);
    })
    .filter(function (id) { return id !== null; });
}

/**
 * Determines which nav link should be marked active based on scroll position.
 * @param {Array<{ id: string, offsetTop: number }>} sections
 * @param {number} scrollPosition - current scroll Y position
 * @param {number} [offset=100] - pixel offset for activation threshold
 * @returns {string|null} - the ID of the active section, or null
 */
function getActiveSection(sections, scrollPosition, offset) {
  if (!Array.isArray(sections) || sections.length === 0) return null;
  if (typeof offset === 'undefined') offset = 100;

  var activeId = null;
  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    if (section && typeof section.offsetTop === 'number') {
      if (scrollPosition >= section.offsetTop - offset) {
        activeId = section.id;
      }
    }
  }
  return activeId;
}

/**
 * Calculates the target scroll position for smooth scrolling to a section.
 * @param {number} sectionTop - the offsetTop of the target section
 * @param {number} [navbarHeight=70] - height of the fixed navbar
 * @returns {number}
 */
function calculateScrollTarget(sectionTop, navbarHeight) {
  if (typeof sectionTop !== 'number' || isNaN(sectionTop)) return 0;
  if (typeof navbarHeight === 'undefined') navbarHeight = 70;
  var target = sectionTop - navbarHeight;
  return target < 0 ? 0 : target;
}

/**
 * Validates that all nav links point to existing section IDs in the document.
 * @param {string[]} linkIds - section IDs referenced by nav links
 * @param {string[]} sectionIds - section IDs actually present in the page
 * @returns {{ valid: boolean, missing: string[] }}
 */
function validateNavLinks(linkIds, sectionIds) {
  if (!Array.isArray(linkIds)) return { valid: true, missing: [] };
  if (!Array.isArray(sectionIds)) return { valid: false, missing: linkIds.slice() };

  var sectionSet = {};
  for (var i = 0; i < sectionIds.length; i++) {
    sectionSet[sectionIds[i]] = true;
  }

  var missing = [];
  for (var j = 0; j < linkIds.length; j++) {
    if (!sectionSet[linkIds[j]]) {
      missing.push(linkIds[j]);
    }
  }

  return {
    valid: missing.length === 0,
    missing: missing
  };
}

module.exports = {
  extractSectionId,
  getNavSectionIds,
  getActiveSection,
  calculateScrollTarget,
  validateNavLinks
};
