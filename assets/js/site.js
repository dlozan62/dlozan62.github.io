/* Progressive enhancements. Every page remains readable without JavaScript. */
'use strict';

document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('.site-nav');

if (menuButton && siteNav) {
  const closeMenu = (restoreFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
    if (restoreFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('is-open', open);
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });

  // Dismiss the expanded menu when navigating outside the header.
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });

  const desktop = window.matchMedia('(min-width: 961px)');
  desktop.addEventListener('change', () => closeMenu());
}

// Keep report tables keyboard-accessible only when they need horizontal scrolling.
const tableRegions = [];
document.querySelectorAll('.charter-table-wrap').forEach((region, index) => {
  const caption = region.querySelector('caption');
  region.setAttribute('role', 'region');
  if (!region.hasAttribute('aria-label')) {
    region.setAttribute('aria-label', caption ? caption.textContent.trim() : `Report table ${index + 1}`);
  }

  const hint = document.createElement('p');
  hint.className = 'table-scroll-hint';
  hint.id = `table-hint-${index + 1}`;
  hint.textContent = 'Scroll horizontally to view the full table.';
  hint.hidden = true;
  region.before(hint);

  const refresh = () => {
    const scrolls = region.scrollWidth > region.clientWidth + 2;
    hint.hidden = !scrolls;
    if (scrolls) {
      region.tabIndex = 0;
      region.setAttribute('aria-describedby', hint.id);
    } else {
      region.removeAttribute('tabindex');
      region.removeAttribute('aria-describedby');
    }
  };
  tableRegions.push(refresh);
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(region);
  refresh();
});
window.addEventListener('load', () => tableRegions.forEach((refresh) => refresh()));

// Keep section links reachable on phones without horizontal scrolling.
const sectionNav = document.querySelector('.on-page-nav');
if (sectionNav) {
  const list = sectionNav.querySelector('ul');
  const toggle = document.createElement('button');
  list.id = 'report-section-links';
  toggle.type = 'button';
  toggle.className = 'section-menu-toggle';
  toggle.textContent = 'On This Page';
  toggle.setAttribute('aria-controls', list.id);
  toggle.setAttribute('aria-expanded', 'false');
  list.before(toggle);
  sectionNav.classList.add('has-section-menu');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  list.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !toggle.offsetWidth) return;
    toggle.setAttribute('aria-expanded', 'false');
    if (!link.hash || !link.getAttribute('href').startsWith('#')) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });
}

// Highlight section links without changing the report's layout.
const sectionLinks = [...document.querySelectorAll('.on-page-nav li a[href^="#"]')];
const sections = sectionLinks.map((link) => ({
  link,
  section: document.getElementById(decodeURIComponent(link.hash.slice(1))),
})).filter((item) => item.section);

if (sections.length) {
  const highlight = () => {
    let active = null;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    sections.forEach((item) => {
      const margin = parseFloat(getComputedStyle(item.section).scrollMarginTop) || 0;
      if (item.section.getBoundingClientRect().top <= offset + margin + 1) active = item;
    });
    sections.forEach((item) => {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  };
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      highlight();
      scheduled = false;
    });
  }, { passive: true });
  highlight();
}

// A direct link to a team member should reveal their notes, even inside a closed entry.
const revealLinkedSection = () => {
  let target;
  try {
    target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  } catch {
    return;
  }
  if (!target) return;
  let opened = false;
  for (let element = target; element; element = element.parentElement) {
    if (element.tagName === 'DETAILS' && !element.open) {
      element.open = true;
      opened = true;
    }
  }
  if (opened) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
};
window.addEventListener('hashchange', revealLinkedSection);
revealLinkedSection();

// Print the answers as well as the questions, then restore the reader's open entries.
let entriesOpenedForPrint = [];
window.addEventListener('beforeprint', () => {
  entriesOpenedForPrint = [...document.querySelectorAll('details:not([open])')];
  entriesOpenedForPrint.forEach((entry) => { entry.open = true; });
});
window.addEventListener('afterprint', () => {
  entriesOpenedForPrint.forEach((entry) => { entry.open = false; });
  entriesOpenedForPrint = [];
});

// Search the document directory in place; all links remain available without JavaScript.
const documentSearch = document.querySelector('.document-search');
if (documentSearch) {
  const input = document.getElementById('document-search');
  const clear = document.getElementById('document-clear');
  const count = document.getElementById('document-count');
  const groups = [...document.querySelectorAll('.document-group')].map((group) => ({
    group,
    context: group.querySelector('.eyebrow').textContent.toLowerCase(),
    rows: [...group.querySelectorAll('li')],
  }));
  const filterDocuments = () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    groups.forEach(({ group, context, rows }) => {
      let visible = 0;
      rows.forEach((row) => {
        const text = `${context} ${row.textContent.toLowerCase()}`;
        row.hidden = !words.every((word) => text.includes(word));
        if (!row.hidden) visible++;
      });
      group.hidden = visible === 0;
      matches += visible;
    });
    count.textContent = matches === 0
      ? 'No documents found. Try another search or clear the filter.'
      : `${matches} document${matches === 1 ? '' : 's'} shown.`;
  };
  input.addEventListener('input', filterDocuments);
  clear.addEventListener('click', () => {
    input.value = '';
    filterDocuments();
    input.focus();
  });
  documentSearch.hidden = false;
  filterDocuments();
}
