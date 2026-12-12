'use strict';

(() => {
  const get = id => document.getElementById(id);
  const routes = Array.from(document.querySelectorAll('#main > section'));
  const landing = get('lab');
  const skip = document.querySelector('.skip');
  const earlierLinks = {
    evidence: 'decision-case-scope',
    'evidence-brief': 'decision-case-scope',
    'evidence-terms': 'decision-case-term',
    'evidence-spec': 'decision-case-spec'
  };
  const contents = get('case-index');
  const library = get('qa-case-library');
  const regionLinks = document.querySelectorAll('[data-qa-region]');
  const wide = matchMedia('(min-width: 900px)');

  function updateRegion(route, target) {
    let active = 'cases';
    if (route.id === 'evidence-library') active = 'evidence';
    else if (['quality-reports', 'workspace-report'].includes(route.id) || target?.id === 'report') active = 'report';
    else if (['workspace', 'documents', 'bilingual', 'review'].includes(route.id)) active = 'workspace';
    for (const link of regionLinks) {
      if (link.dataset.qaRegion === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function display(moveFocus) {
    const hash = location.hash.slice(1);
    const target = get(earlierLinks[hash] || hash);
    const route = routes.find(section => section.contains(target)) || landing;
    for (const section of routes) section.hidden = section !== route;
    updateRegion(route, target);

    const heading = route.querySelector('h1,h2');
    skip.href = '#' + heading.id;
    if (!hash) return;
    if (target instanceof HTMLDetailsElement) target.open = true;
    for (let parent = target?.parentElement; parent && parent !== route; parent = parent.parentElement) {
      if (parent instanceof HTMLDetailsElement) parent.open = true;
    }
    const destination = route.contains(target) ? target : route;
    const focus = destination.matches('details') ? destination.querySelector('summary')
      : destination.querySelector('h1,h2,h3,button') || destination;
    if (moveFocus) {
      if (!focus.matches('summary,button,a')) focus.tabIndex = -1;
      focus.focus({preventScroll: true});
    }
    if (routes.includes(destination)) window.scrollTo(0, 0);
    else destination.scrollIntoView();
  }

  // Repeated clicks on a current fragment should also restore keyboard focus.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hash !== location.hash || event.button || event.metaKey
      || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    display(true);
  });

  for (const link of document.querySelectorAll('a[target="_blank"]')) {
    link.setAttribute('aria-label', link.textContent.trim() + ' (opens in a new tab)');
  }

  function updateIndexes() {
    contents.open = wide.matches;
    if (library) library.open = wide.matches;
  }
  updateIndexes();
  wide.addEventListener('change', updateIndexes);
  get('case-contents').addEventListener('click', () => {
    if (!wide.matches) contents.open = false;
  });
  window.addEventListener('hashchange', () => display(true));
  display(false);

  const printStates = new Map();
  window.addEventListener('beforeprint', () => {
    const disclosures = [];
    if (!get('workspace-report').hidden) disclosures.push(...get('workspace-report').querySelectorAll('details'));
    if (!get('case').hidden) disclosures.push(get('aster-brief'));
    for (const detail of disclosures) {
      printStates.set(detail, detail.open);
      detail.open = true;
    }
  });
  window.addEventListener('afterprint', () => {
    for (const [detail, open] of printStates) detail.open = open;
    printStates.clear();
  });

  const session = get('bq-work');
  const status = get('bq-summary');
  function syncReport() {
    get('bq-export').disabled = session.hidden;
    get('bq-report-note').textContent = session.hidden ? 'No bilingual document session loaded.' : status.textContent;
  }
  const observer = new MutationObserver(syncReport);
  observer.observe(session, {attributes: true, attributeFilter: ['hidden']});
  observer.observe(status, {childList: true, subtree: true, characterData: true});
  syncReport();
})();
